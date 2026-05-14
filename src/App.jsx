import './index.css'
import { useState } from 'react'

const bills = [
  {
    label: '500€',
    value: 500,
    count: 0,
  },
  {
    label: '200€',
    value: 200,
    count: 0,
  },
  {
    label: '100€',
    value: 100,
    count: 0,
  },
  {
    label: '50€',
    value: 50,
    count: 0,
  },
  {
    label: '20€',
    value: 20,
    count: 0,
  },
  {
    label: '10€',
    value: 10,
    count: 0,
  },
  {
    label: '5€',
    value: 5,
    count: 0,
  },
  {
    label: '2€',
    value: 2,
    count: 0,
  },
  {
    label: '1€',
    value: 1,
    count: 0,
  },
  {
    label: '0.50€',
    value: 0.5,
    count: 0,
  },
  {
    label: '0.20€',
    value: 0.2,
    count: 0,
  },
  {
    label: '0.10€',
    value: 0.1,
    count: 0,
  },
  {
    label: '0.05€',
    value: 0.05,
    count: 0,
  },
  {
    label: '0.02€',
    value: 0.02,
    count: 0,
  },
  {
    label: '0.01€',
    value: 0.01,
    count: 0,
  },
] 

function App() {
  const [billsState, setBillsState] = useState(bills)
  const increaseBillCount = (index, amount) => {
    const newBillsState = [...billsState]
    newBillsState[index].count += amount
    setBillsState(newBillsState)
  }

  const [cashAmountInSystem, setCashAmountInSystem] = useState()
  const [cardAmountOnReader, setCardAmountOnReader] = useState()
  const [cardAmountInSystem, setCardAmountInSystem] = useState()
  const [remainingExpenses, setRemainingExpenses] = useState()

  const [currentEmployeeName, setCurrentEmployeeName] = useState('')
  const [currentEmployeeHours, setCurrentEmployeeHours] = useState()
  const [employees, setEmployees] = useState([])
  const [tipDistribution, setTipDistribution] = useState(null)

  const removeEmployee = (indexToRemove) => {
    setEmployees(employees.filter((_, index) => index !== indexToRemove))
  }

  const handleSubmit = () => {
    const safeNumber = (value) => Number.isFinite(value) ? value : 0
    let cashAmountInWallet = parseFloat(calculateTotalBillAmount(billsState).toFixed(2))
    let safeRemainingExpenses = safeNumber(remainingExpenses)
    let safeCashAmountInSystem = safeNumber(cashAmountInSystem)
    let safeCardAmountOnReader = safeNumber(cardAmountOnReader)
    let safeCardAmountInSystem = safeNumber(cardAmountInSystem)

    let cashAmountWithoutDailyExpenses = cashAmountInWallet + Math.abs(safeRemainingExpenses)
    let cashTipAmount = parseFloat(calculateTotalAmount(cashAmountWithoutDailyExpenses, safeCashAmountInSystem).tipAmount.toFixed(2))
    let cardTipAmount = parseFloat(calculateTotalAmount(safeCardAmountOnReader, safeCardAmountInSystem).tipAmount.toFixed(2))
    let totalTipAmount = parseFloat((cashTipAmount + cardTipAmount).toFixed(2))
    let totalRevenue = parseFloat((cashAmountInWallet + safeCardAmountOnReader - totalTipAmount).toFixed(2))

    console.log('=================== - Handler - ===================')
    console.log('Cash Amount in Wallet:', cashAmountInWallet)
    console.log('Remaining Expenses:', safeRemainingExpenses)
    console.log('Cash Amount without Daily Expenses:', cashAmountWithoutDailyExpenses)
    console.log('Cash Tip Amount:', cashTipAmount)
    console.log('Card Tip Amount:', cardTipAmount)
    console.log('Total Tip Amount:', totalTipAmount)
    console.log('Total Revenue:', totalRevenue)

    let employeeShares = calculateEmployeeShares(employees, totalTipAmount)
    let distribution = calculateCashDistribution(billsState, employeeShares)

    console.log('Employee Shares:', employeeShares)
    console.log('Tip Distribution:', distribution)
    setTipDistribution({
      totalRevenue,
      totalTipAmount,
      cashAmountInWallet,
      employeeShares,
      distribution,
    })
  }

  return (
    <>
      <div className='w-full bg-gradient-to-br from-blue-500 via-blue-400 to-cyan-400 text-white min-h-screen flex items-center justify-center p-4'>
        <div className='h-max w-screen max-w-7xl md:p-8 sm:p-6 p-4 flex flex-col gap-8'>
          <h1 className='text-5xl font-bold drop-shadow-lg mb-4'>Abrechnung</h1>
          <div className='flex flex-col gap-8'>
            {/* Bargeld */}
            <div className='gap-4 flex flex-col bg-white/10 rounded-3xl p-6 backdrop-blur-sm border border-white/20'>
              <h2 className='text-2xl font-bold text-white'>Bargeld</h2>
              {/* Scheine */}
              <div className='grid gap-2 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 mt-4'>
                <h3 className='text-xl font-bold col-span-full'>Bargeld im Geldbeutel</h3>
                {billsState.map((bill, index) => (
                  <div key={index} className='flex flex-col rounded-xl overflow-hidden bg-white/5 border border-white/20 items-center justify-center hover:bg-white/10 transition-colors'>
                    {/* Schein Label */}
                    <div className='px-4 py-2 text-lg font-semibold text-white'>
                      {bill.label}
                    </div>
                    {/* Buttons */}
                    <div className='flex flex-row w-full flex-1 items-center justify-center'>
                      <button 
                        onClick={bill.count > 0 ? () => increaseBillCount(index, -1) : undefined}
                        className={`flex-1 py-2 font-bold text-lg hover:bg-white/10 transition-colors ${bill.count === 0 ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                      >
                        −
                      </button>
                      <div className='flex-1 py-2 text-lg font-semibold text-center border-l border-r border-white/10'>
                        {bill.count}
                      </div>
                      <button 
                        onClick={() => increaseBillCount(index, 1)}
                        className='flex-1 py-2 font-bold text-lg hover:bg-white/10 transition-colors cursor-pointer'
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className='flex flex-col gap-2'>
                <h3 className='text-lg font-semibold text-white'>Bargeld im System</h3>
                <input 
                  type="number"
                  className='w-full rounded-lg p-4 text-lg font-semibold text-gray-800 border-2 border-white/20 bg-white/20 focus:bg-white/30 focus:border-white/40 outline-none transition-all' 
                  placeholder='Betrag eingeben'
                  value={cashAmountInSystem}
                  onChange={(e) => setCashAmountInSystem(parseFloat(e.target.value))}
                />
              </div>
            </div>

            {/* Karte */}
            <div className='flex flex-col gap-4 bg-white/10 rounded-3xl p-6 backdrop-blur-sm border border-white/20'>
              <h2 className='text-2xl font-bold text-white'>Kartenzahlung</h2>

              <div className='flex flex-col gap-2'>
                <h3 className='text-lg font-semibold text-white'>Betrag im Gerät</h3>
                <input 
                  type="number"
                  className='w-full rounded-lg p-4 text-lg font-semibold text-gray-800 border-2 border-white/20 bg-white/20 focus:bg-white/30 focus:border-white/40 outline-none transition-all' 
                  placeholder='Betrag eingeben'
                  value={cardAmountOnReader}
                  onChange={(e) => setCardAmountOnReader(parseFloat(e.target.value))}
                />
              </div>

              <div className='flex flex-col gap-2'>
                <h3 className='text-lg font-semibold text-white'>Betrag im System</h3>
                <input 
                  type="number"
                  className='w-full rounded-lg p-4 text-lg font-semibold text-gray-800 border-2 border-white/20 bg-white/20 focus:bg-white/30 focus:border-white/40 outline-none transition-all' 
                  placeholder='Betrag eingeben'
                  value={cardAmountInSystem}
                  onChange={(e) => setCardAmountInSystem(parseFloat(e.target.value))}
                />
              </div>
            </div>

            {/* Andere */}
            <div className='flex flex-col gap-4 bg-white/10 rounded-3xl p-6 backdrop-blur-sm border border-white/20'>
              <h2 className='text-2xl font-bold text-white'>Restliche Ausgaben</h2>
              <h3 className='text-sm text-white/80'>z.B. Einkäufe</h3>
              <input 
                type="number"
                className='w-full rounded-lg p-4 text-lg font-semibold text-gray-800 border-2 border-white/20 bg-white/20 focus:bg-white/30 focus:border-white/40 outline-none transition-all' 
                placeholder='Betrag eingeben'
                value={remainingExpenses}
                onChange={(e) => setRemainingExpenses(parseFloat(e.target.value))}
              />
            </div>

            {/* Arbeiter an dem Tag */}
            <div className='flex flex-col gap-4 bg-white/10 rounded-3xl p-6 backdrop-blur-sm border border-white/20'>
              <h2 className='text-2xl font-bold text-white'>Mitarbeiter</h2>
              {/* Mitarbeiter Hinzufügen */}
              <div className='grid grid-cols-3 gap-2'>
                <input 
                  type="text"
                  className='rounded-lg p-3 font-semibold text-gray-800 border-2 border-white/20 bg-white/20 focus:bg-white/30 focus:border-white/40 outline-none transition-all' 
                  placeholder='Name'
                  value={currentEmployeeName}
                  onChange={(e) => setCurrentEmployeeName(e.target.value)}
                />
                <input 
                  type="number"
                  className='rounded-lg p-3 font-semibold text-gray-800 border-2 border-white/20 bg-white/20 focus:bg-white/30 focus:border-white/40 outline-none transition-all' 
                  placeholder='Stunden'
                  value={currentEmployeeHours}
                  onChange={(e) => setCurrentEmployeeHours(parseFloat(e.target.value))}
                />
                <button 
                  onClick={() => {
                    if (currentEmployeeName && currentEmployeeHours) {
                      setEmployees([...employees, { name: currentEmployeeName, hours: currentEmployeeHours }]);
                      setCurrentEmployeeName('');
                      setCurrentEmployeeHours('');
                    }
                  }}
                  className='rounded-lg py-3 text-2xl font-bold text-white bg-gradient-to-br from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 transition-all shadow-lg hover:shadow-xl'
                >
                  +
                </button>
              </div>

              <div className='border-0 grid gap-3 grid-cols-1 md:grid-cols-2'>
                <div className='flex flex-row w-full items-center justify-between px-4 py-3 gap-4 bg-gradient-to-r from-purple-500/20 to-purple-400/10 rounded-lg border border-purple-400/30'>
                  <div className='flex-1 min-w-0'>
                    <div className='text-lg font-bold text-white truncate'>
                      Küche
                    </div>
                    <div className='text-sm text-white/70'>
                      30% Anteil
                    </div>
                  </div>
                  <div className='h-10 w-10 rounded-full text-xl font-bold text-purple-300 border border-purple-400/50 bg-purple-500/20 flex items-center justify-center'>
                    •
                  </div>
                </div>
                {employees.map((employee, index) => (
                  <div key={index} className='flex flex-row w-full items-center justify-between px-4 py-3 gap-4 bg-white/5 rounded-lg border border-white/20 hover:bg-white/10 transition-colors'>
                    <div className='flex-1 min-w-0'>
                      <div className='text-lg font-semibold text-white truncate'>
                        {employee.name}
                      </div>
                      <div className='text-sm text-white/70'>
                        {employee.hours}h
                      </div>
                    </div>
                    <button
                      onClick={() => removeEmployee(index)}
                      className='h-10 w-10 rounded-full text-lg font-bold bg-red-500/20 text-red-300 border border-red-400/50 hover:bg-red-500/40 transition-colors'
                      aria-label={`Mitarbeiter ${employee.name} entfernen`}
                    >
                      −
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className='flex flex-col gap-4 bg-white/10 rounded-3xl p-6 backdrop-blur-sm border border-white/20'>
              <h2 className='text-2xl font-bold text-white'>Abschicken</h2>
              <button 
                onClick={() => {handleSubmit()}}
                className='w-full rounded-xl py-4 px-6 text-xl font-bold text-white bg-gradient-to-br from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95'
              >
                Abrechnung Berechnen
              </button>
              <div className='flex flex-col gap-3 mt-2'>
                <div className='bg-white/10 rounded-lg p-4 border border-white/20'>
                  <h3 className='text-sm text-white/70 mb-1'>Umsatz</h3>
                  <h3 className='text-2xl font-bold text-white'>{tipDistribution ? formatCurrency(tipDistribution.totalRevenue) : formatCurrency(0)}</h3>
                </div>
                <div className='bg-white/10 rounded-lg p-4 border border-white/20'>
                  <h3 className='text-sm text-white/70 mb-1'>Trinkgeld</h3>
                  <h3 className='text-2xl font-bold text-green-300'>{tipDistribution ? formatCurrency(tipDistribution.totalTipAmount) : formatCurrency(0)}</h3>
                </div>
              </div>
            </div>
            {tipDistribution && (
              <div className='rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm'>
                <h2 className='text-2xl font-bold text-white mb-2'>Trinkgeld-Verteilung aus Bargeld</h2>
                <p className='text-sm text-white/80 mb-4'>Die Verteilung empfiehlt, welche Scheine und Münzen aus dem Geldbeutel verwendet werden können. Einige Münzen können überbezahlt werden, wenn keine passende Kombination möglich ist.</p>
                <div className='mt-4 grid gap-4'>
                  {tipDistribution.distribution.results.map((result, index) => (
                    <div key={index} className='rounded-2xl border border-white/20 bg-white/5 p-5 hover:bg-white/10 transition-colors'>
                      <div className='flex items-center justify-between gap-4'>
                        <div>
                          <div className='text-lg font-bold text-white'>{result.name}</div>
                          <div className='text-sm text-white/70'>Ideal: {formatCurrency(result.target)}</div>
                        </div>
                        <div className='text-right'>
                          <div className='text-2xl font-bold text-green-300'>{formatCurrency(result.actual)}</div>
                          <div className={`text-sm ${result.overpay >= 0 ? 'text-yellow-300' : 'text-red-300'}`}>{result.overpay >= 0 ? `+${formatCurrency(result.overpay)}` : formatCurrency(result.overpay)}</div>
                        </div>
                      </div>
                      <div className='mt-4 grid gap-2 text-sm text-white/90'>
                        {result.allocation.length > 0 ? result.allocation.map((item, idx) => (
                          <div key={idx} className='flex items-center gap-2'>
                            <span className='font-semibold text-green-300'>•</span>
                            <span>{item.count} × {item.label}</span>
                          </div>
                        )) : (
                          <div className='text-white/60'>Kein Bargeld zugewiesen</div>
                        )}
                      </div>
                    </div>
                  ))}
                  {tipDistribution.distribution.insufficientCash && (
                    <div className='rounded-2xl border border-red-400/50 bg-red-500/20 p-5 text-red-200'>
                      <span className='font-bold'>⚠ Achtung:</span> Nicht genug Bargeld im Geldbeutel. Die Vorschläge können nicht alle idealen Beträge abdecken.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function calculateTotalBillAmount(bills) {
  let totalBillAmount = 0
  bills.forEach(bill => {
    totalBillAmount += bill.value * bill.count
  })
  return totalBillAmount
}

function calculateTotalAmount(amountOnReader, amountInSystem) {
  let tipAmount = amountOnReader - amountInSystem
  return {
    totalAmount: amountInSystem,
    tipAmount: tipAmount,
  }
}

function calculateEmployeeShare(employeeHours, totalHours, totalAmount) {
  let share = (employeeHours / totalHours) * totalAmount
  return share
}

function calculateEmployeeShares(employees, totalAmount) {
  const kitchenShare = parseFloat((totalAmount * 0.3).toFixed(2))
  const remainingAmount = totalAmount - kitchenShare
  const totalHours = employees.reduce((sum, employee) => sum + employee.hours, 0)

  const employeeShares = employees.map(employee => {
    const share = totalHours === 0
      ? 0
      : calculateEmployeeShare(employee.hours, totalHours, remainingAmount)

    return {
      name: employee.name,
      hours: employee.hours,
      share: parseFloat(share.toFixed(2)),
    }
  })

  return [
    { name: 'Küche', hours: 0, share: kitchenShare },
    ...employeeShares,
  ]
}

function calculateCashDistribution(bills, shares) {
  const availableBills = bills
    .map(bill => ({ label: bill.label, value: bill.value, count: bill.count }))
    .sort((a, b) => b.value - a.value)

  const billValueByLabel = new Map(availableBills.map(bill => [bill.label, bill.value]))
  const totalCash = availableBills.reduce((sum, bill) => sum + bill.value * bill.count, 0)
  const totalTarget = shares.reduce((sum, share) => sum + share.share, 0)
  const results = []
  let remainingCash = parseFloat(totalCash.toFixed(2))

  for (const share of shares) {
    const target = parseFloat(share.share.toFixed(2))
    let remaining = target
    const allocation = []

    for (const bill of availableBills) {
      if (bill.count <= 0 || remaining <= 0) continue
      const useCount = Math.min(Math.floor((remaining + 1e-9) / bill.value), bill.count)
      if (useCount > 0) {
        allocation.push({ label: bill.label, count: useCount })
        bill.count -= useCount
        remaining = parseFloat((remaining - useCount * bill.value).toFixed(2))
      }
    }

    let actual = allocation.reduce((sum, item) => sum + item.count * billValueByLabel.get(item.label), 0)
    actual = parseFloat(actual.toFixed(2))

    if (remaining > 0 && availableBills.some(bill => bill.count > 0)) {
      const overpayBill = availableBills.slice().reverse().find(bill => bill.count > 0)
      if (overpayBill) {
        allocation.push({ label: overpayBill.label, count: 1 })
        overpayBill.count -= 1
        actual = parseFloat((actual + overpayBill.value).toFixed(2))
      }
    }

    // Konsolidiere gleiche Labels
    const consolidatedAllocation = consolidateAllocation(allocation)

    results.push({
      name: share.name,
      target,
      actual,
      overpay: parseFloat((actual - target).toFixed(2)),
      allocation: consolidatedAllocation,
    })

    remainingCash = parseFloat((remainingCash - actual).toFixed(2))
  }

  return {
    results,
    totalCash: totalCash,
    remainingCash,
    insufficientCash: totalCash < totalTarget,
  }
}

function consolidateAllocation(allocation) {
  const map = new Map()
  for (const item of allocation) {
    if (map.has(item.label)) {
      map.get(item.label).count += item.count
    } else {
      map.set(item.label, { label: item.label, count: item.count })
    }
  }
  return Array.from(map.values())
}

function formatCurrency(amount) {
  return `${amount.toFixed(2).replace('.', ',')} €`
}

export default App
