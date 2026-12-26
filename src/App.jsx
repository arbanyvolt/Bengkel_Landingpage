import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { workshop } from './data/workshop.js'
import { anatomyHotspots, catalogFor } from './data/anatomy.js'
import { extraParts } from './data/anatomyCollection.js'
import { oilSchedules, resolveVehicleModelLabel } from './data/oilSchedule.js'
import { getMaintenanceItems } from './data/maintenanceSchedule.js'
import { services, isServiceAvailableForVehicle } from './data/services.js'
import { getLiveWorkshopStatus } from './utils/liveStatus.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import WorkshopStory from './components/WorkshopStory.jsx'
import MotorcycleAnatomy from './modules/anatomy/MotorcycleAnatomy.jsx'
import OilCalculatorSection from './modules/oil/OilCalculatorSection.jsx'
import ServiceEstimator from './modules/estimator/ServiceEstimator.jsx'
import WorkshopInfoSection from './components/WorkshopInfoSection.jsx'
import Footer from './components/Footer.jsx'
import BriefBar from './components/BriefBar.jsx'
import AssistantShell from './components/AssistantShell.jsx'

const inspectionParts = ['matic', 'bebek', 'sport'].flatMap(type => catalogFor(type).flatMap(group => group.parts))

export default function App() {
  const inspection = useRef(null)
  const [vehicleType, setVehicleType] = useState('matic')
  const [modelId, setModelId] = useState('beat')
  const [customModelName, setCustomModelName] = useState('')
  const [selectedMotor, setSelectedMotor] = useState(null)
  const [selectedPartId, setSelectedPartId] = useState(null)
  const [includePartInBrief, setIncludePartInBrief] = useState(false)
  const [oilResult, setOilResult] = useState(null)
  const [includeOilInBrief, setIncludeOilInBrief] = useState(false)
  const [selectedMaintenanceIds, setSelectedMaintenanceIds] = useState([])
  const [selectedServices, setSelectedServices] = useState({})
  const [briefOpen, setBriefOpen] = useState(false)

  const [liveStatus, setLiveStatus] = useState(() => getLiveWorkshopStatus(workshop))

  useEffect(() => {
    let timer
    function syncStatus() {
      clearTimeout(timer)
      if (document.hidden) return

      const now = new Date()
      const status = getLiveWorkshopStatus(workshop, now)
      setLiveStatus((prev) =>
        prev.dayName === status.dayName && prev.label === status.label && prev.detail === status.detail
          ? prev
          : status
      )
      // Ikuti pergantian menit meski tab baru saja aktif kembali.
      timer = setTimeout(syncStatus, 60_000 - (now.getTime() % 60_000))
    }

    syncStatus()
    document.addEventListener('visibilitychange', syncStatus)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', syncStatus)
    }
  }, [])

  const selectedPartObj = useMemo(() => {
    if (!selectedPartId) return null
    const base = anatomyHotspots.find((h) => h.id === selectedPartId)
    if (!base) return inspectionParts.find(p => p.id === selectedPartId) ?? extraParts.find(p => p.id === selectedPartId) ?? null
    const dynamicLabel = base.byVehicleType?.[vehicleType]?.label || base.label
    return { ...base, label: dynamicLabel }
  }, [selectedPartId, vehicleType])

  const vehicleLabel = useMemo(
    () => resolveVehicleModelLabel(vehicleType, modelId, customModelName),
    [vehicleType, modelId, customModelName]
  )

  const briefMaintenance = useMemo(() => {
    const { items } = getMaintenanceItems(vehicleType, modelId)
    return items.filter((item) => selectedMaintenanceIds.includes(item.id)).map((item) => item.name)
  }, [vehicleType, modelId, selectedMaintenanceIds])

  const briefServices = useMemo(
    () =>
      services
        .filter((svc) => isServiceAvailableForVehicle(svc, vehicleType, modelId) && Boolean(selectedServices[svc.id]))
        .map((svc) => {
          const opt = svc.partOptions.find((o) => o.id === selectedServices[svc.id])
          return { name: svc.name, optionLabel: opt?.label || '' }
        }),
    [selectedServices, vehicleType, modelId]
  )

  const handleSelectPart = (partId, motor) => {
    setSelectedMotor(motor)
    setSelectedPartId(partId)
    if (!partId) setIncludePartInBrief(false)
  }

  const handleToggleService = (serviceId, defaultOptionId) => {
    setSelectedServices((prev) => {
      if (prev[serviceId]) {
        const next = { ...prev }
        delete next[serviceId]
        return next
      }
      return { ...prev, [serviceId]: defaultOptionId }
    })
  }

  const handleChangePartOption = (serviceId, optionId) => {
    setSelectedServices((prev) => ({ ...prev, [serviceId]: optionId }))
  }

  const handleOilResultChange = useCallback((res) => {
    setOilResult(res)
  }, [])

  const handleToggleMaintenance = useCallback((itemId) => {
    setSelectedMaintenanceIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    )
  }, [])

  const handleChangeVehicleType = useCallback((nextType) => {
    setVehicleType(nextType)
    const models = oilSchedules[nextType]?.models || []
    setModelId((prev) => (models.some((m) => m.id === prev) ? prev : models[0]?.id || ''))
  }, [])

  const handleApplySuggestion = (suggestion) => {
    if (suggestion?.vehicleType) handleChangeVehicleType(suggestion.vehicleType)
    if (suggestion?.partId) {
      if (!includePartInBrief) setSelectedPartId(suggestion.partId)
      if (inspection.current?.inspect(suggestion.partId, suggestion.vehicleType ?? vehicleType)) return
    }
    if (suggestion?.sectionId) {
      const target = document.getElementById(suggestion.sectionId)
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-workshop-bg)] text-[var(--color-workshop-ink)]">
      <Navbar workshop={workshop} liveStatus={liveStatus} />

      <main>
        <Hero workshop={workshop} liveStatus={liveStatus} />

        <WorkshopStory workshop={workshop} liveStatus={liveStatus} />

        <MotorcycleAnatomy
          ref={inspection}
          vehicleType={vehicleType}
          selectedPartId={selectedPartId}
          selectedMotor={selectedMotor}
          onSelectPart={handleSelectPart}
          includePartInBrief={includePartInBrief}
          onTogglePartInBrief={() => setIncludePartInBrief((v) => !v)}
        />

        <OilCalculatorSection
          workshop={workshop}
          vehicleType={vehicleType}
          onChangeVehicleType={handleChangeVehicleType}
          modelId={modelId}
          onChangeModelId={setModelId}
          customModelName={customModelName}
          onChangeCustomModelName={setCustomModelName}
          includeOilInBrief={includeOilInBrief}
          onToggleOilInBrief={() => setIncludeOilInBrief((v) => !v)}
          onResultChange={handleOilResultChange}
          selectedMaintenanceIds={selectedMaintenanceIds}
          onToggleMaintenance={handleToggleMaintenance}
        />

        <ServiceEstimator
          vehicleType={vehicleType}
          onChangeVehicleType={handleChangeVehicleType}
          modelId={modelId}
          onChangeModelId={setModelId}
          customModelName={customModelName}
          onChangeCustomModelName={setCustomModelName}
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onChangePartOption={handleChangePartOption}
          onOpenBrief={() => setBriefOpen(true)}
        />

        <WorkshopInfoSection workshop={workshop} liveStatus={liveStatus} />
      </main>

      <Footer workshop={workshop} />

      <BriefBar
        workshop={workshop}
        vehicleLabel={includePartInBrief && selectedMotor && !includeOilInBrief && !briefMaintenance.length && !briefServices.length ? selectedMotor : vehicleLabel}
        selectedPart={includePartInBrief && selectedPartObj ? {
          ...selectedPartObj,
          label: selectedMotor ? selectedPartObj.label + ' · ' + selectedMotor : selectedPartObj.label,
        } : null}
        oilResult={includeOilInBrief ? oilResult : null}
        selectedMaintenance={briefMaintenance}
        selectedServices={briefServices}
        isOpen={briefOpen}
        onSetOpen={setBriefOpen}
      />

      <AssistantShell
        workshop={workshop}
        activeContext={{
          vehicleType,
          modelId,
          selectedPart: anatomyHotspots.find(h => h.id === selectedPartObj?.topic) ?? selectedPartObj,
          oilStatus: oilResult,
        }}
        onApplySuggestion={handleApplySuggestion}
      />
    </div>
  )
}
