# Business Hours Calculation Reference

## 🕐 Definition

**Business Hours:** 8:00 AM to 5:00 PM, Monday through Friday only

- **Hours per day:** 9 hours (8am-5pm)
- **Days per week:** 5 days (Monday-Friday)
- **Holidays excluded:** 10 US federal holidays per year
- **Weekends:** Saturday and Sunday do NOT count

## 📅 US Federal Holidays (2024-2025)

| Holiday | 2024 Date | 2025 Date |
|---------|-----------|-----------|
| New Year's Day | Jan 1 | Jan 1 |
| MLK Day | Jan 15 | Jan 20 |
| Presidents Day | Feb 19 | Feb 17 |
| Memorial Day | May 27 | May 26 |
| Independence Day | Jul 4 | Jul 4 |
| Labor Day | Sep 2 | Sep 1 |
| Columbus Day | Oct 14 | Oct 13 |
| Veterans Day | Nov 11 | Nov 11 |
| Thanksgiving | Nov 28 | Nov 27 |
| Christmas | Dec 25 | Dec 25 |

## 📊 Calculation Examples

### Example 1: Same Day Response
```
Ticket Created:  Monday 10:00 AM
First Response:  Monday 2:00 PM
Business Hours:  4 hours ✓
```

### Example 2: Weekend Bridge
```
Ticket Created:  Friday 4:00 PM
First Response:  Monday 9:00 AM
Business Hours:  1 hour ✓
(Weekend hours don't count)
```

### Example 3: After Hours Creation
```
Ticket Created:  Tuesday 6:00 PM (after 5pm)
First Response:  Wednesday 10:00 AM
Business Hours:  2 hours ✓
(Tuesday 6pm → Wednesday 8am counts as 0)
(Wednesday 8am → 10am = 2 hours)
```

### Example 4: Holiday Bridge
```
Ticket Created:  Wednesday 3:00 PM (day before Thanksgiving)
First Response:  Friday 11:00 AM (day after Thanksgiving)
Business Hours:  6 hours ✓
Wednesday 3pm-5pm:  2 hours
Thursday (holiday): 0 hours
Friday 8am-11am:    3 hours
Total:              5 hours
```

### Example 5: Multi-Day Resolution
```
Ticket Created:  Monday 9:00 AM
Resolved:        Friday 3:00 PM
Business Hours:  41 hours ✓

Monday 9am-5pm:    8 hours
Tuesday 8am-5pm:   9 hours
Wednesday 8am-5pm: 9 hours
Thursday 8am-5pm:  9 hours
Friday 8am-3pm:    6 hours
Total:             41 hours
```

## 💻 Code Usage

### Calculate Business Hours Between Two Dates
```typescript
import { calculateBusinessHours } from './lib/businessHours';

const created = new Date('2025-01-27 10:00:00');
const responded = new Date('2025-01-28 14:30:00');

const hours = calculateBusinessHours(created, responded);
// Returns: 12.5 (Monday 10am-5pm = 7hrs + Tuesday 8am-2:30pm = 5.5hrs)
```

### Add Business Hours to a Date
```typescript
import { addBusinessHours } from './lib/businessHours';

const ticketCreated = new Date('2025-01-27 16:00:00'); // Monday 4pm
const slaDeadline = addBusinessHours(ticketCreated, 8); // +8 business hours

// Result: Tuesday 1:00 PM
// (Monday 4pm-5pm = 1hr, Tuesday 8am-12pm = 4hrs, 12pm-1pm = 1hr = total 6hrs... wait)
// Actually: Monday 4pm-5pm = 1hr, Tuesday 8am-3pm = 7hrs = 8hrs total
```

### Check if Date is Business Day
```typescript
import { isBusinessDay } from './lib/businessHours';

const monday = new Date('2025-01-27');
const saturday = new Date('2025-01-25');
const july4 = new Date('2025-07-04');

isBusinessDay(monday);   // true
isBusinessDay(saturday); // false (weekend)
isBusinessDay(july4);    // false (holiday)
```

## 📈 Impact on Metrics

### Traditional Calculation (WRONG)
```
Ticket Created: Friday 4:00 PM
First Response: Monday 9:00 AM
Clock Hours: 41 hours ❌

This makes it look like the team is slow!
```

### Business Hours Calculation (CORRECT)
```
Ticket Created: Friday 4:00 PM
First Response: Monday 9:00 AM
Business Hours: 1 hour ✓

This accurately reflects that the team 
responded in 1 business hour!
```

## 💰 Cost Savings Calculation

### Formula
```
Cost Savings = Hours Saved × Hourly Rate
```

### Industry Standard Rate
```
Average Support Cost: $75/hour
(Based on Tier 1-2 support industry averages)
```

### Example Automation Rule
```typescript
{
  name: "Auto-GDPR Request Handler",
  category: "Data Request",
  avgTimeSavedPerTicket: 6.2,  // business hours
  applicableTicketCount: 181,
  implementedDate: new Date('2024-02-01')
}

// Calculation:
Hours Saved = 6.2 × 181 = 1,122.2 hours
Cost Savings = 1,122.2 × $75 = $84,165
```

## 🎯 Best Practices

### For Accurate Reporting
1. ✅ Always use `calculateBusinessHours()` for time calculations
2. ✅ Store both `createdAt` and `firstResponseAt` timestamps
3. ✅ Calculate metrics on-demand rather than storing pre-calculated values
4. ✅ Document the business hours definition in UI

### For Forecasting
1. ✅ Use actual ticket volume trends
2. ✅ Account for seasonal variations
3. ✅ Update forecasts monthly
4. ✅ Include confidence intervals for projections

### For Automation ROI
1. ✅ Track per-ticket savings, not aggregate averages
2. ✅ Measure before/after for each automation rule
3. ✅ Include implementation costs in ROI calculations
4. ✅ Monitor automation accuracy (false positives/negatives)

## 🔍 Common Pitfalls to Avoid

### ❌ Using Clock Hours
```typescript
// WRONG
const hours = (endDate - startDate) / (1000 * 60 * 60);
```

### ✅ Using Business Hours
```typescript
// CORRECT
const hours = calculateBusinessHours(startDate, endDate);
```

### ❌ Ignoring Holidays
```typescript
// WRONG - assumes all weekdays are business days
if (date.getDay() !== 0 && date.getDay() !== 6) {
  // count it
}
```

### ✅ Checking for Holidays
```typescript
// CORRECT
if (isBusinessDay(date)) {
  // count it
}
```

### ❌ Aggregate Averages
```typescript
// WRONG - loses per-ticket granularity
const avgBefore = 5.2;
const avgAfter = 3.1;
const savings = (avgBefore - avgAfter) * totalTickets;
```

### ✅ Per-Ticket Calculations
```typescript
// CORRECT - accurate per-ticket tracking
tickets.forEach(ticket => {
  if (ticket.wasAutomated) {
    totalSavings += rule.avgTimeSavedPerTicket;
  }
});
```

## 📊 Reporting Templates

### Executive Summary
```
Automation Impact - Q4 2024

Total Business Hours Saved: 2,340 hours
Estimated Cost Savings: $175,500
Automation Rate: 52% of tickets
Top Performing Rule: "Security Alert Enrichment"
  - 121 tickets processed
  - 5.5 hours saved per ticket
  - $49,912 in savings

*All calculations use business hours only 
(8am-5pm, M-F, excluding holidays)
```

### Technical Metrics
```
Response Time Analysis - TIE Platform

Current Avg: 2.8 business hours
Previous Avg: 5.8 business hours
Improvement: 51.7% reduction
Methodology: Business hours only (8am-5pm, M-F, exc. holidays)
Sample Size: 1,847 tickets over 12 months
```

---

**Last Updated:** 2025-01-28  
**Maintained By:** Analytics Platform Team  
**Questions?** See `/lib/businessHours.ts` for implementation details
