function calculateNetSalary(basicSalary, benefits) {
   
    // Calculate gross salary
    const grossSalary = basicSalary + benefits;

    // Calculate PAYE (Tax)
    const payee = calculatePayee(grossSalary);

    // Calculate NHIF deductions
    const nhif = calculateNHIF(grossSalary);

    // Calculate NSSF deductions
    const nssf = calculateNSSF(grossSalary);

    // Calculate total deductions and net salary
    const totalDeductions = payee + nhif + nssf;
    const netSalary = grossSalary - totalDeductions;

    // Return complete salary breakdown
    return {
        basicSalary: basicSalary,
        benefits: benefits,
        grossSalary: grossSalary,
        deductions: {
            payee: payee,
            nhif: nhif,
            nssf: nssf,
            total: totalDeductions
        },
        netSalary: netSalary,
        breakdown: {
            payeePercentage: (payee / grossSalary) * 100,
            nhifPercentage: (nhif / grossSalary) * 100,
            nssfPercentage: (nssf / grossSalary) * 100,
            deductionsPercentage: (totalDeductions / grossSalary) * 100,
            netPercentage: (netSalary / grossSalary) * 100
        }
    };
}

function calculatePayee(grossSalary) {
    const annualGross = grossSalary * 12;
    let annualTax = 0;

    // KRA Tax Brackets for 2024
    if (annualGross <= 288000) {
        annualTax = annualGross * 0.10;
    } else if (annualGross <= 388000) {
        annualTax = 28800 + ((annualGross - 288000) * 0.25);
    } else if (annualGross <= 6000000) {
        annualTax = 28800 + 25000 + ((annualGross - 388000) * 0.30);
    } else if (annualGross <= 9600000) {
        annualTax = 28800 + 25000 + 1683600 + ((annualGross - 6000000) * 0.325);
    } else {
        annualTax = 28800 + 25000 + 1683600 + 1170000 + ((annualGross - 9600000) * 0.35);
    }

    return annualTax / 12;
}

function calculateNHIF(grossSalary) {
    // NHIF Deduction Rates 2024
    if (grossSalary <= 5999) return 150;
    if (grossSalary <= 7999) return 300;
    if (grossSalary <= 11999) return 400;
    if (grossSalary <= 14999) return 500;
    if (grossSalary <= 19999) return 600;
    if (grossSalary <= 24999) return 750;
    if (grossSalary <= 29999) return 850;
    if (grossSalary <= 34999) return 900;
    if (grossSalary <= 39999) return 950;
    if (grossSalary <= 44999) return 1000;
    if (grossSalary <= 49999) return 1100;
    if (grossSalary <= 59999) return 1200;
    if (grossSalary <= 69999) return 1300;
    if (grossSalary <= 79999) return 1400;
    if (grossSalary <= 89999) return 1500;
    if (grossSalary <= 99999) return 1600;
    return 1700;
}

function calculateNSSF(grossSalary) {
    // NSSF Tier II - Employee contributes 6% of pensionable pay
    // Upper Earnings Limit: KES 36,000
    const pensionablePay = Math.min(grossSalary, 36000);
    return pensionablePay * 0.06;
}