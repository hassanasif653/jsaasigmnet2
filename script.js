// question1
var studentnames = [];

// question2
var studentnameobject = new Array();

// question3
var stringarray = ["karachi", "lahore", "islamabad", "peshawar", "quetta"];

// question4
var numberarray = [22, 33, 44, 55, 66];

// question5
var booleanarray = [true, false, true, false, true];

// question6
var mixedarray = ["hassan", 20, true];

// question7
var qualifications = ["1)SSC", "2)HSC", "3)BCS", "4)BS", "5)BCOM", "6)MS", "7)M.Phil.", "8)PhD"];
document.write("<h3>Qualifications:</h3>");
for (var i = 0; i < qualifications.length; i++) {
    document.write(qualifications[i] + "<br><hr>");
}

// question8
var studentname = ["tahir", "hassan", "asif"];
var studentscores = [320, 400, 380];
var totalmarks = 500;

for (var j = 0; j < studentname.length; j++) {
    document.write("<h3>Score of " + studentname[j] + " is " + studentscores[j] + ". Percentage: " + (studentscores[j] * 100) / totalmarks + "%</h3><hr>");
}

// QUESTION 9
document.write("<h3>Original Colors:</h3>");
var colornames = ['yellow', 'blue', 'green', 'red'];
document.write(colornames[0] + "<br>" + colornames[1] + "<br>" + colornames[2] + "<br>" + colornames[3] + "<br><br>");

// Part A
var userinput = prompt("Enter the color that you want to add at the beginning:");
colornames.unshift(userinput);
document.write("<h3>After adding color at the beginning:</h3>");
document.write(colornames.join("<br>") + "<br><br>");

// Part B
userinput = prompt("Enter a color to add to the end:");
colornames.push(userinput);
document.write("<h3>Updated array after adding color to the end:</h3>");
document.write(colornames.join("<br>") + "<br><br>");

// Part C
var colornames = ["Red", "Green", "Blue"];
var color1 = prompt("Enter first color to add at the beginning:");
var color2 = prompt("Enter second color to add at the beginning:");
colornames.unshift(color1, color2);
document.write("After adding two colors at the beginning:<br>");
document.write(colornames + "<br><br>");

// Part D
colornames.shift();
document.write("After deleting the first color:<br>");
document.write(colornames + "<br><br>");

// Part E
colornames.pop();
document.write("After deleting the last color:<br>");
document.write(colornames + "<br><br>");

// Part F
var addIndex = parseInt(prompt("Enter index to add a color:"));
var addColor = prompt("Enter color to add:");
colornames.splice(addIndex, 0, addColor);
document.write("After adding color at index " + addIndex + ":<br>");
document.write(colornames + "<br><br>");

// Part G
var delindex = parseInt(prompt("Enter index to start deleting:"));
var delcount = parseInt(prompt("Enter how many colors to delete:"));
colornames.splice(delindex, delcount);
document.write("After deleting " + delcount + " color(s) starting from index " + delindex + ":<br>");
document.write(colornames + "<br><br>");
document.write("<hr>");

// question10
var studentscore = [322, 240, 430, 170];
document.write(`Scores of Students: ${studentscore}<br>`);
studentscore.sort((a, b) => a - b);
document.write(`Ordered Scores of Students: ${studentscore}<br>`);
document.write("<hr>");

// question11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar", "Multan", "Rawalpindi"];
var selectedCities = cities.slice(1, 3);

document.write("<h2>Cities list:</h2>");
document.write(cities + "<br>");

document.write("<h2>Selected cities list:</h2>");
document.write(selectedCities + "<br>");
document.write("<hr>");

// question12
var arr = ["This", "is", "my", "cat"];
var sentence = "";
for (var i = 0; i < arr.length; i++) {
    sentence += arr[i];
    if (i < arr.length - 1) {
        sentence += " ";
    }
}

document.write("<h2>Array:</h2>");
for (var i = 0; i < arr.length; i++) {
    document.write(arr[i]);
    if (i < arr.length - 1) {
        document.write(",");
    }
}
document.write("<br>");
document.write("<h2>String:</h2>");
document.write(sentence + "<br>");
document.write("<hr>");

// question13 - Queue
var queue = [];
queue.push("keyboard");
queue.push("mouse");
queue.push("printer");
queue.push("monitor");

document.write("<h2>Devices:</h2>");
for (var i = 0; i < queue.length; i++) {
    document.write(queue[i]);
    if (i < queue.length - 1) {
        document.write(",");
    }
}
document.write("<br>");

document.write("<h2>Out:</h2>");
for (var i = 0; i < queue.length; i++) {
    document.write("Output: " + queue[i] + "<br>");
}
document.write("<hr>");

// question14 - Stack
var stack = [];
stack.push("keyboard");
stack.push("mouse");
stack.push("printer");
stack.push("monitor");

document.write("<h2>Devices:</h2>");
for (var i = 0; i < stack.length; i++) {
    document.write(stack[i]);
    if (i < stack.length - 1) {
        document.write(",");
    }
}
document.write("<br>");

document.write("<h2>Out:</h2>");
for (var i = stack.length - 1; i >= 0; i--) {
    document.write("Output: " + stack[i] + "<br>");
}
document.write("<hr>");

// question15 - Dropdown
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write('<select name="phones">');
for (var i = 0; i < manufacturers.length; i++) {
    document.write('<option value="' + manufacturers[i] + '">' + manufacturers[i] + '</option>');
}
document.write('</select>');
