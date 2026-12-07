let TotalSalary = function (s1, s2) {    // 200000, 10000
    if(s2 = 0) {
        total = s1;
    }
    if (s2 > 0) {
        total = s1 + s2;   // 2010000
    }

    if (s2 < 0 ) {
        total = s1 - s2;
    }

    return total;
}




let mainSalary = 200000;
let tution = 10000;

TotalSalary(mainSalary, tution) // TotalSalary(200000, 10000 )

2010000

/*
TotalSalary = {}
mainSalary = 200000
tution = 100000




*/