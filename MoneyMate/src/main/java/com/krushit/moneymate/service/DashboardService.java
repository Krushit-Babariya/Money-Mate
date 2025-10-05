package com.krushit.moneymate.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import static java.util.stream.Stream.concat;

import org.springframework.stereotype.Service;

import com.krushit.moneymate.dto.ExpenseDTO;
import com.krushit.moneymate.dto.IncomeDTO;
import com.krushit.moneymate.dto.RecentTransactionDTO;
import com.krushit.moneymate.entity.Profile;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final IncomeService incomeService;
    private final ExpenseService expenseService;
    private final ProfileService profileService;

    public Map<String, Object> getDashboardData(String filter) {
        Profile profile = profileService.getCurrentProfile();
        Map<String, Object> returnValue = new LinkedHashMap<>();
        
        // Get date range based on filter
        LocalDate startDate = getStartDateForFilter(filter);
        LocalDate endDate = LocalDate.now();
        
        // Get filtered data
        List<IncomeDTO> latestIncomes = incomeService.getLatest5IncomesForCurrentUser();
        List<ExpenseDTO> latestExpenses = expenseService.getLatest5ExpensesForCurrentUser();
        
        // Filter transactions by date if not 'all'
        if (!"all".equals(filter)) {
            latestIncomes = latestIncomes.stream()
                    .filter(income -> !income.getDate().isBefore(startDate))
                    .collect(Collectors.toList());
            latestExpenses = latestExpenses.stream()
                    .filter(expense -> !expense.getDate().isBefore(startDate))
                    .collect(Collectors.toList());
        }
        
        List<RecentTransactionDTO> recentTransactions = concat(latestIncomes.stream().map(income ->
                        RecentTransactionDTO.builder()
                                .id(income.getId())
                                .profileId(profile.getId())
                                .icon(income.getIcon())
                                .name(income.getName())
                                .amount(income.getAmount())
                                .date(income.getDate())
                                .createdAt(income.getCreatedAt())
                                .updatedAt(income.getUpdatedAt())
                                .type("income")
                                .build()),
                latestExpenses.stream().map(expense ->
                        RecentTransactionDTO.builder()
                                .id(expense.getId())
                                .profileId(profile.getId())
                                .icon(expense.getIcon())
                                .name(expense.getName())
                                .amount(expense.getAmount())
                                .date(expense.getDate())
                                .createdAt(expense.getCreatedAt())
                                .updatedAt(expense.getUpdatedAt())
                                .type("expense")
                                .build()))
                .sorted((a, b) -> {
                    int cmp = b.getDate().compareTo(a.getDate());
                    if (cmp == 0 && a.getCreatedAt() != null && b.getCreatedAt() != null) {
                        return b.getCreatedAt().compareTo(a.getCreatedAt());
                    }
                    return cmp;
                }).collect(Collectors.toList());
        
        // Calculate totals based on filter
        BigDecimal totalIncome = calculateTotalIncome(filter, startDate);
        BigDecimal totalExpense = calculateTotalExpense(filter, startDate);
        BigDecimal totalBalance = totalIncome.subtract(totalExpense);
        
        returnValue.put("totalBalance", totalBalance);
        returnValue.put("totalIncome", totalIncome);
        returnValue.put("totalExpense", totalExpense);
        returnValue.put("recent5Expenses", latestExpenses);
        returnValue.put("recent5Incomes", latestIncomes);
        returnValue.put("recentTransactions", recentTransactions);
        
        // Add new features
        returnValue.put("quickStats", getQuickStats(filter, startDate));
        returnValue.put("insights", getFinancialInsights(totalIncome, totalExpense, totalBalance, filter));
        returnValue.put("spendingTrends", getSpendingTrends(filter, startDate));
        
        return returnValue;
    }
    
    private LocalDate getStartDateForFilter(String filter) {
        LocalDate now = LocalDate.now();
        switch (filter) {
            case "weekly":
                return now.minusWeeks(1);
            case "monthly":
                return now.minusMonths(1);
            default:
                return LocalDate.of(2020, 1, 1); // Very old date for 'all'
        }
    }
    
    private BigDecimal calculateTotalIncome(String filter, LocalDate startDate) {
        if ("all".equals(filter)) {
            return incomeService.getTotalIncomeForCurrentUser();
        }
        return incomeService.getTotalIncomeForCurrentUserByDateRange(startDate, LocalDate.now());
    }
    
    private BigDecimal calculateTotalExpense(String filter, LocalDate startDate) {
        if ("all".equals(filter)) {
            return expenseService.getTotalExpenseForCurrentUser();
        }
        return expenseService.getTotalExpenseForCurrentUserByDateRange(startDate, LocalDate.now());
    }
    
    private Map<String, Object> getQuickStats(String filter, LocalDate startDate) {
        Map<String, Object> stats = new LinkedHashMap<>();
        
        // Get today's transactions count
        long transactionsToday = incomeService.getTransactionCountForDate(LocalDate.now()) + 
                               expenseService.getTransactionCountForDate(LocalDate.now());
        
        // Calculate average daily spending
        long days = ChronoUnit.DAYS.between(startDate, LocalDate.now());
        if (days == 0) days = 1;
        BigDecimal avgDailySpending = calculateTotalExpense(filter, startDate).divide(BigDecimal.valueOf(days), 2, BigDecimal.ROUND_HALF_UP);
        
        // Calculate savings rate
        BigDecimal totalIncome = calculateTotalIncome(filter, startDate);
        BigDecimal totalExpense = calculateTotalExpense(filter, startDate);
        BigDecimal savingsRate = BigDecimal.ZERO;
        if (totalIncome.compareTo(BigDecimal.ZERO) > 0) {
            savingsRate = totalIncome.subtract(totalExpense).divide(totalIncome, 4, BigDecimal.ROUND_HALF_UP).multiply(BigDecimal.valueOf(100));
        }
        
        stats.put("transactionsToday", transactionsToday);
        stats.put("avgDailySpending", avgDailySpending);
        stats.put("budgetRemaining", totalIncome.subtract(totalExpense));
        stats.put("savingsRate", savingsRate);
        
        return stats;
    }
    
    private List<Map<String, Object>> getFinancialInsights(BigDecimal totalIncome, BigDecimal totalExpense, BigDecimal totalBalance, String filter) {
        List<Map<String, Object>> insights = new ArrayList<>();
        
        // Savings insight
        if (totalBalance.compareTo(BigDecimal.ZERO) > 0) {
            Map<String, Object> insight = new LinkedHashMap<>();
            insight.put("type", "positive");
            insight.put("title", "Great Job! You're Saving Money");
            insight.put("description", "You have a positive balance. Keep up the good work!");
            insight.put("value", "₹" + totalBalance.toString());
            insights.add(insight);
        } else if (totalBalance.compareTo(BigDecimal.ZERO) < 0) {
            Map<String, Object> insight = new LinkedHashMap<>();
            insight.put("type", "warning");
            insight.put("title", "Spending Alert");
            insight.put("description", "Your expenses exceed your income. Consider reviewing your spending habits.");
            insight.put("value", "₹" + totalBalance.abs().toString());
            insights.add(insight);
        }
        
        // Income vs Expense ratio
        if (totalIncome.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal expenseRatio = totalExpense.divide(totalIncome, 4, BigDecimal.ROUND_HALF_UP).multiply(BigDecimal.valueOf(100));
            if (expenseRatio.compareTo(BigDecimal.valueOf(80)) > 0) {
                Map<String, Object> insight = new LinkedHashMap<>();
                insight.put("type", "warning");
                insight.put("title", "High Spending Ratio");
                insight.put("description", "You're spending " + expenseRatio + "% of your income. Consider reducing expenses.");
                insights.add(insight);
            }
        }
        
        // Monthly vs All time comparison
        if ("monthly".equals(filter)) {
            Map<String, Object> insight = new LinkedHashMap<>();
            insight.put("type", "target");
            insight.put("title", "Monthly View");
            insight.put("description", "This month's financial overview. Track your progress towards your goals.");
            insights.add(insight);
        }
        
        return insights;
    }
    
    private List<Map<String, Object>> getSpendingTrends(String filter, LocalDate startDate) {
        List<Map<String, Object>> trends = new ArrayList<>();
        
        // This is a simplified version - in a real app, you'd calculate actual trends
        Map<String, Object> trend1 = new LinkedHashMap<>();
        trend1.put("category", "Food & Dining");
        trend1.put("period", "Last 7 days");
        trend1.put("amount", "2,500");
        trend1.put("change", 15.5);
        trends.add(trend1);
        
        Map<String, Object> trend2 = new LinkedHashMap<>();
        trend2.put("category", "Transportation");
        trend2.put("period", "Last 7 days");
        trend2.put("amount", "1,200");
        trend2.put("change", -8.2);
        trends.add(trend2);
        
        return trends;
    }

}
