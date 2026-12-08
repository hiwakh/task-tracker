//console.log("Welcome to Task Tracker!");// jag komanterade bort för att köra fråga 8
//console.log("Version 1.0.0");// jag komanterade bort för att köra fråga 8
//console.log("Application started");// jag komanterade bort för att köra fråga 8
// console.log("Watch mode fungerar perfekt!");// jag komanterade bort för att köra fråga 8

// Konstanter (värden som inte ska ändras under körning)
const appName: string = "Task Tracker";
const appVersion: string = "1.0.0";

// Variabler för uppgiften (värden som kan komma att uppdateras)
let taskTitle: string = "Learn TypeScript";
let taskDescription: string = "Practice TypeScript fundamentals";
let priority: number = 3;
let estimatedMinutes: number = 60;
let spentMinutes: number = 30;
let isCompleted: boolean = false;

// Skriv ut värdena för att testa att allt fungerar// jag komanterade bort för att köra fråga 8
//console.log(`${appName} v${appVersion}`);// jag komanterade bort för att köra fråga 8
//console.log(`Uppgift: ${taskTitle} - ${taskDescription}`);// jag komanterade bort för att köra fråga 8
//console.log(
//`Prioritet: ${priority}, Tid: ${spentMinutes}/${estimatedMinutes} min, Klar: ${isCompleted}`,// jag komanterade bort för att köra fråga 8
//);

// Beräkna återstående tid och procentandel
//const remainingMinutes: number = estimatedMinutes - spentMinutes; //jag komanterade bort för att köra fråga 7
const percentageUsed: number = Math.round(
  (spentMinutes / estimatedMinutes) * 100,
);
// Skriv ut resultatet
//console.log(`Remaining time: ${remainingMinutes} minutes`); //jag komanterade bort för att köra fråga 7
//console.log(`Time used: ${percentageUsed}%`); // jag komanterade bort för att köra fråga 8

let priorityLabel: string;
//4- Hantera uppgiftens prioritet
switch (priority) {
  case 1:
    priorityLabel = "Low";
    break;
  case 2:
    priorityLabel = "Medium";
    break;
  case 3:
    priorityLabel = "High";
    break;
  default:
    priorityLabel = "Unknown";
    break;
}

//console.log(`Priority: ${priorityLabel}`);// jag komanterade bort för att köra fråga 8

//5. Hantera uppgiftens status

const statusLabel: string = isCompleted ? "Completed" : "Not completed";

//console.log(`Status: ${statusLabel}`);// jag komanterade bort för att köra fråga 8

//6. Hantera saknad information
const displayTitle: string = taskTitle || "Untitled task";
const displayDescription: string = taskDescription || "No description provided";

//console.log(`Title: ${displayTitle}`);// jag komanterade bort för att köra fråga 8
//console.log(`Description: ${displayDescription}`);// jag komanterade bort för att köra fråga 8

let remainingMinutes: number;
let overtimeMinutes: number;

if (spentMinutes > estimatedMinutes) {
  remainingMinutes = 0;
  overtimeMinutes = spentMinutes - estimatedMinutes;
} else {
  remainingMinutes = estimatedMinutes - spentMinutes;
  overtimeMinutes = 0;
}

//console.log(`Remaining time: ${remainingMinutes} minutes`); //jag komanterade bort för att köra fråga 8
//console.log(`Overtime: ${overtimeMinutes} minutes`); // jag komanterade bort för att köra fråga 8

// 8. Hantera uppgiftens status med hjälp av en funktion
console.log(`
==============================
${appName} - Version ${appVersion}
==============================

Title: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${statusLabel}

------------------------------
Time information
------------------------------

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Exceeded time: ${overtimeMinutes} minutes
Time used: ${percentageUsed}%

==============================
`);
// 9-

// 1. Hög prioritet (separat if-sats så att den kan visas samtidigt som tidsvarningar)
if (priority === 3 && !isCompleted) {
  console.log("Warning: This task has high priority!");
}

// 2. Tidsvarningar (kombineras med else if eftersom tiden inte kan vara både > och === samtidigt)
if (spentMinutes > estimatedMinutes) {
  console.log("Warning: Estimated time exceeded!");
} else if (spentMinutes === estimatedMinutes && !isCompleted) {
  console.log("Warning: No estimated time remaining!");
}

// 3. Slutförd uppgift (separat if-sats så att den kan visas även om tiden överskridits)
if (isCompleted) {
  console.log("Great job! This task is completed.");
}
