type FinancialAnalyticsProps = {
    totalIncome: number;
    totalExpense: number;
    expensePercentage: number;
    netCashFlow: number;
    financialStatus: string;
};

function FinancialAnalytics({
    totalIncome,
    totalExpense,
    expensePercentage,
    netCashFlow,
    financialStatus
}: FinancialAnalyticsProps) {
    return (
        <section className="financial-analytics">
        <h2>Финансовая аналитика</h2>

        <p>Доля расходов от доходов</p>

        <h3>{totalIncome > 0 ? `${expensePercentage}%` : "Нет доходов"}</h3>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(expensePercentage, 100)}%`,
              backgroundColor:
                totalExpense > totalIncome ? "#ef4444" : "#22c55e",
            }}
          />
        </div>

        <p
          className="financial-status"
          style={{
            color:
              netCashFlow > 0
                ? "#22c55e"
                : netCashFlow < 0
                  ? "#ef4444"
                  : "#94a3b8",
          }}
        >
          {financialStatus}
        </p>
      </section>
    )
}

export default FinancialAnalytics;



