import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { milestoneCategories, milestones, type CalendarMonth, type Milestone, type MilestoneCategory, type Period } from '../data/milestones'
import { projects, type Project } from '../data/projects'
import '../styles/calendar.css'

const monthFormat = new Intl.DateTimeFormat('en', { month: 'long' })
const monthAndYearFormat = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' })
const monthNames = Array.from({ length: 12 }, (_, index) => monthFormat.format(new Date(2000, index, 1)))
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const categoryColors: Record<MilestoneCategory, string> = {
  Education: 'education', 'Professional experience': 'experience', Entrepreneurship: 'entrepreneurship',
  Research: 'research', Projects: 'projects', Achievements: 'achievements',
}
const seasonOrder = { Spring: 3, Summer: 6, Fall: 9, Winter: 12 }

function monthKey({ year, month }: CalendarMonth) {
  return year * 12 + month
}

function fromDate(date: Date): CalendarMonth {
  return { year: date.getFullYear(), month: (date.getMonth() + 1) as CalendarMonth['month'] }
}

function formatMonth({ year, month }: CalendarMonth) {
  return monthAndYearFormat.format(new Date(year, month - 1, 1))
}

function formatPeriod(period: Period) {
  if (period.kind === 'season') return `${period.season} ${period.year}`
  if (period.kind === 'month') return formatMonth(period.start)
  if (period.start.year === period.end.year) {
    return `${monthNames[period.start.month - 1]}–${formatMonth(period.end)}`
  }
  return `${formatMonth(period.start)}–${formatMonth(period.end)}`
}

function periodOrder(period: Period) {
  return period.kind === 'season' ? period.year * 12 + seasonOrder[period.season] : monthKey(period.start)
}

const orderedMilestones = [...milestones].sort((a, b) => periodOrder(a.period) - periodOrder(b.period))
const milestoneYears = milestones.flatMap(({ period }) => {
  if (period.kind === 'season') return [period.year]
  return period.kind === 'range' ? [period.start.year, period.end.year] : [period.start.year]
})

function coversMonth(period: Period, month: CalendarMonth) {
  if (period.kind === 'season') return false
  const key = monthKey(month)
  return key >= monthKey(period.start) && key <= monthKey(period.kind === 'range' ? period.end : period.start)
}

function MilestoneList({ items, selected, onSelect }: {
  items: readonly Milestone[]
  selected?: Milestone
  onSelect: (id: string) => void
}) {
  return (
    <ul className="calendar-milestones">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" data-category={categoryColors[item.category]} aria-pressed={item === selected} onClick={() => onSelect(item.id)}>
            <strong>{item.title}</strong>
            <span>{formatPeriod(item.period)} · {item.status}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function MonthGrid({ month, today }: { month: CalendarMonth; today: Date }) {
  const first = new Date(month.year, month.month - 1, 1).getDay()
  const days = new Date(month.year, month.month, 0).getDate()
  const weeks = Math.ceil((days + first) / 7)
  const currentMonth = monthKey(fromDate(today)) === monthKey(month)

  return (
    <table className="calendar-grid" aria-label={formatMonth(month)}>
      <thead><tr>{weekdays.map((day) => <th key={day} scope="col">{day}</th>)}</tr></thead>
      <tbody>
        {Array.from({ length: weeks }, (_, week) => (
          <tr key={week}>
            {weekdays.map((day, index) => {
              const number = week * 7 + index - first + 1
              const isToday = currentMonth && number === today.getDate()
              return <td key={day}>{number >= 1 && number <= days && <span aria-current={isToday ? 'date' : undefined}>{number}</span>}</td>
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Calendar({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const today = new Date()
  const [month, setMonth] = useState(() => fromDate(today))
  const [view, setView] = useState<'month' | 'timeline'>('month')
  const [category, setCategory] = useState<MilestoneCategory | 'All'>('All')
  const [selectedId, setSelectedId] = useState<string>()
  const minYear = Math.min(today.getFullYear() - 5, ...milestoneYears)
  const maxYear = Math.max(today.getFullYear() + 5, ...milestoneYears)
  const filtered = orderedMilestones.filter((milestone) => category === 'All' || milestone.category === category)
  const monthly = filtered.filter(({ period }) => coversMonth(period, month))
  const seasonal = filtered.filter(({ period }) => period.kind === 'season' && period.year === month.year)
  const visible = view === 'timeline' ? filtered : [...monthly, ...seasonal]
  const selected = visible.find(({ id }) => id === selectedId) ?? visible[0]
  const project = selected?.projectId ? projects.find(({ id }) => id === selected.projectId) : undefined

  function moveMonth(offset: number) {
    setMonth((current) => fromDate(new Date(current.year, current.month - 1 + offset, 1)))
  }

  return (
    <div className="calendar-app">
      <div className="calendar-toolbar">
        <div className="calendar-views" role="group" aria-label="Calendar view">
          <button type="button" aria-pressed={view === 'month'} onClick={() => setView('month')}>Month</button>
          <button type="button" aria-pressed={view === 'timeline'} onClick={() => setView('timeline')}>Timeline</button>
        </div>
        <label>Category
          <select value={category} onChange={(event) => {
            const value = milestoneCategories.find((item) => item === event.target.value)
            setCategory(value ?? 'All')
          }}>
            <option value="All">All categories</option>
            {milestoneCategories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {view === 'month' && (
        <div className="calendar-toolbar calendar-month-tools">
          <button type="button" onClick={() => setMonth(fromDate(new Date()))}>Today</button>
          <button type="button" aria-label="Previous month" disabled={month.year === minYear && month.month === 1} onClick={() => moveMonth(-1)}><ChevronLeft size={16} /></button>
          <button type="button" aria-label="Next month" disabled={month.year === maxYear && month.month === 12} onClick={() => moveMonth(1)}><ChevronRight size={16} /></button>
          <select aria-label="Month" value={month.month} onChange={(event) => {
            setMonth({ ...month, month: Number(event.target.value) as CalendarMonth['month'] })
          }}>
            {monthNames.map((name, index) => <option key={name} value={index + 1}>{name}</option>)}
          </select>
          <select aria-label="Year" value={month.year} onChange={(event) => setMonth({ ...month, year: Number(event.target.value) })}>
            {Array.from({ length: maxYear - minYear + 1 }, (_, index) => (
              <option key={minYear + index} value={minYear + index}>{minYear + index}</option>
            ))}
          </select>
        </div>
      )}

      <div className="calendar-body">
        <div className="calendar-main">
          {view === 'month' ? (
            <>
              <h2>{formatMonth(month)}</h2>
              <div className="calendar-month" data-has-milestones={monthly.length > 0}>
                <MonthGrid month={month} today={today} />
                {monthly.length > 0 && (
                  <div className="calendar-period-items">
                    <h3>Milestones for this month</h3>
                    <MilestoneList items={monthly} selected={selected} onSelect={setSelectedId} />
                  </div>
                )}
              </div>
              {monthly.length === 0 && <p className="calendar-empty">No month-specific milestones in this view.</p>}
              {seasonal.length > 0 && (
                <section className="calendar-season">
                  <h3>Seasonal milestones · {month.year}</h3>
                  <MilestoneList items={seasonal} selected={selected} onSelect={setSelectedId} />
                </section>
              )}
            </>
          ) : (
            <>
              <h2>Career timeline</h2>
              {filtered.length
                ? <MilestoneList items={filtered} selected={selected} onSelect={setSelectedId} />
                : <p className="calendar-empty">No milestones in this category.</p>}
            </>
          )}
        </div>
        <aside className="calendar-detail" aria-label="Milestone details" aria-live="polite">
          {selected ? (
            <>
              <span className="calendar-category" data-category={categoryColors[selected.category]}>{selected.category}</span>
              <h3>{selected.title}</h3>
              <p>{formatPeriod(selected.period)}</p>
              <p className="calendar-status">{selected.status}</p>
              {project && <button type="button" onClick={() => onOpenProject(project)}>Open {project.name}</button>}
            </>
          ) : <p>Select a timeline milestone or another month to see details.</p>}
        </aside>
      </div>
    </div>
  )
}
