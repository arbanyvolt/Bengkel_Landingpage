import { useCallback, useEffect, useMemo, useState } from 'react'
import { workshop } from './data/workshop.js'
import { anatomyHotspots } from './data/anatomy.js'
import { oilSchedules, resolveVehicleModelLabel } from './data/oilSchedule.js'
import { getMaintenanceItems } from './data/maintenanceSchedule.js'
import { services, isServiceAvailableForVehicle } from './data/services.js'
import { getLiveWorkshopStatus } from './utils/liveStatus.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MotorcycleAnatomy from './modules/anatomy/MotorcycleAnatomy.jsx'
import OilCalculatorSection from './modules/oil/OilCalculatorSection.jsx'
import ServiceEstimator from './modules/estimator/ServiceEstimator.jsx'
import WorkshopInfoSection from './components/WorkshopInfoSection.jsx'
import Footer from './components/Footer.jsx'
import BriefBar from './components/BriefBar.jsx'
import AssistantShell from './components/AssistantShell.jsx'

export default function App() {
  const [vehicleType, setVehicleType] = useState('matic')
  const [modelId, setModelId] = useState('beat')
  const [customModelName, setCustomModelName] = useState('')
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
    if (!base) return null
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

  const handleSelectPart = (partId) => {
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

  const pruneForVehicle = useCallback((nextType, nextModelId) => {
    setSelectedServices((prev) => {
      const keys = Object.keys(prev)
      if (keys.length === 0) return prev
      let changed = false
      const next = {}
      for (const id of keys) {
        const svc = services.find((s) => s.id === id)
        if (svc && isServiceAvailableForVehicle(svc, nextType, nextModelId)) {
          next[id] = prev[id]
        } else {
          changed = true
        }
      }
      return changed ? next : prev
    })
    setSelectedMaintenanceIds((prev) => {
      if (prev.length === 0) return prev
      const validIds = new Set(getMaintenanceItems(nextType, nextModelId).items.map((item) => item.id))
      const filtered = prev.filter((id) => validIds.has(id))
      return filtered.length === prev.length ? prev : filtered
    })
  }, [])

  const handleChangeModelId = useCallback((nextModelId) => {
    setModelId(nextModelId)
    pruneForVehicle(vehicleType, nextModelId)
  }, [vehicleType, pruneForVehicle])

  const handleChangeVehicleType = useCallback((nextType) => {
    setVehicleType(nextType)
    const models = oilSchedules[nextType]?.models || []
    const nextModelId = models.some((m) => m.id === modelId) ? modelId : models[0]?.id || ''
    setModelId(nextModelId)
    pruneForVehicle(nextType, nextModelId)
  }, [modelId, pruneForVehicle])

  const handleApplySuggestion = (suggestion) => {
    if (suggestion?.vehicleType) handleChangeVehicleType(suggestion.vehicleType)
    if (suggestion?.partId) setSelectedPartId(suggestion.partId)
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

        <MotorcycleAnatomy
          vehicleType={vehicleType}
          onChangeVehicleType={handleChangeVehicleType}
          selectedPartId={selectedPartId}
          onSelectPart={handleSelectPart}
          includePartInBrief={includePartInBrief}
          onTogglePartInBrief={() => setIncludePartInBrief((v) => !v)}
        />

        <OilCalculatorSection
          workshop={workshop}
          vehicleType={vehicleType}
          onChangeVehicleType={handleChangeVehicleType}
          modelId={modelId}
          onChangeModelId={handleChangeModelId}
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
          onChangeModelId={handleChangeModelId}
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
        vehicleLabel={vehicleLabel}
        selectedPart={includePartInBrief ? selectedPartObj : null}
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
          selectedPart: selectedPartObj,
          oilStatus: oilResult,
        }}
        onApplySuggestion={handleApplySuggestion}
      />
    </div>
  )
}
