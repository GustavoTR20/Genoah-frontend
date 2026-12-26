import { useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import { getSpendingForecast } from '../utils/subscriptionForecast'

function SpendingChart({ subscriptions }) {
  const [months, setMonths] = useState(6)

  const {
    forecast,
    activeCount,
    scheduledCount
  } = getSpendingForecast(subscriptions)

  const chartData = forecast.slice(0, months)

  return (
    <section className='spending-chart'>

      <div className='chart-header'>
        <div>
          <h2>Monthly Spending Forecast</h2>

          <p className='chart-description'>
            {scheduledCount} of {activeCount} active services
            {' '}with upcoming payment dates
          </p>
        </div>

        <select
          className='chart-filter'
          value={months}
          onChange={(event) => setMonths(Number(event.target.value))}
          aria-label='Forecast period'
        >
          <option value={6}>Next 6 months</option>
          <option value={12}>Next 12 months</option>
        </select>
      </div>

      {scheduledCount === 0 ? (
        <p className='chart-description'>
          Add an upcoming payment date to see your forecast.
        </p>
      ) : (
        <ResponsiveContainer width='100%' height={260}>

          <AreaChart data={chartData}>
            <defs>
              <linearGradient
                id='spendingGradient'
                x1='0'
                y1='0'
                x2='0'
                y2='1'
              >
                <stop
                  offset='0%'
                  stopColor='var(--accent)'
                  stopOpacity={0.24}
                />

                <stop
                  offset='100%'
                  stopColor='var(--accent)'
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke='#303644'
              strokeDasharray='4 4'
              vertical={false}
            />

            <XAxis
              dataKey='month'
              stroke='#9ca3af'
              axisLine={false}
              tickLine={false}
              fontSize={12}
            />

            <YAxis
              stroke='#9ca3af'
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `€${value}`}
              fontSize={12}
              width={60}
              domain={[0, 'auto']}
            />

            <Tooltip
              formatter={(value) => [
                `€${Number(value).toFixed(2)}`,
                'Monthly Cost'
              ]}
              contentStyle={{
                backgroundColor: 'var(--panel-bg)',
                border: '1px solid var(--border)',
                borderRadius: '10px'
              }}
              labelStyle={{
                color: 'var(--text)'
              }}
              itemStyle={{
                color: 'var(--accent)'
              }}
            />

            <Area
              type='monotone'
              dataKey='amount'
              stroke='var(--accent)'
              strokeWidth={3}
              fill='url(#spendingGradient)'
              activeDot={{ r: 5 }}
            />

          </AreaChart>

        </ResponsiveContainer>
      )}

    </section>
  )
}

export default SpendingChart