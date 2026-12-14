/* 
- ให้เขียน Function ที่ชื่อว่า updateStudentScore ซึ่งมีคุณสมบัติต่อไปนี้
    - รับ Parameter 3 ตัวคือ studentsInfo, targetStudent, addScore
        1. studentsInfo เป็น Array ของ Object ที่บรรจุรายชื่อนักเรียน โดย Object แต่ละอันจะมี Key 4 ตัวได้แก่ name , age, classNumber และ score
        2. targetStudent เป็น String ที่บรรจุชื่อนักเรียนที่ต้องการค้นหา
        3. addScore เป็น Number ที่บรรจุตัวเลขคะแนนที่จะเพิ่มเข้าไป
    - Function นี้จะค้นหาว่า studentsInfo มี targetStudent อยู่หรือไม่ และ Return ค่าออกมาดังนี้:
        - หากพบให้
            - เพิ่ม addScore เข้าไปใน score
            - จากนั้น Return ข้อความ <targetStudent> score is now <newScore>
        - หากไม่พบให้ Return Not found <targetStudent> on the list.
    - เมื่อ Algorithm นี้ทำงาน จะต้องเห็นผลลัพธ์ด้านล่าง
*/

// Start coding here
function updateStudentScore(studentsInfo, targetStudent, addScore) {
  let left = 0;
  let right = studentsInfo.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    const student = studentsInfo[middle];

    if (student.name === targetStudent) {
      student.score += addScore;
      return `${targetStudent} score is now ${student.score}`;
    }

    if (student.name < targetStudent) {
      left = middle + 1; // ตัดครึ่งซ้ายทิ้ง
    } else {
      right = middle - 1; // ตัดครึ่งขวาทิ้ง
    }
  }

  return `Not found ${targetStudent} on the list`;
}

const studentsInfo = [
  { name: "Alice", age: 14, classNumber: 8, score: 70 },
  { name: "Bob", age: 13, classNumber: 7, score: 65 },
  { name: "Charlie", age: 15, classNumber: 9, score: 85 },
  { name: "Diana", age: 14, classNumber: 8, score: 75 },
  { name: "Ethan", age: 13, classNumber: 7, score: 47 },
];

console.log(updateStudentScore(studentsInfo, "Ethan", 20));
// Ethan score is now 67

console.log(updateStudentScore(studentsInfo, "Jenny", 10));
// Not found Jenny on the list
