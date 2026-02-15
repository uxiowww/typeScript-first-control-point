
type Hobby= 'спорт' | 'танцы' | 'игры' | 'музыка';
let myHobby: Hobby;
myHobby = 'спорт';
console.log('Мое хобби:', myHobby);
myHobby = 'музыка';
console.log('Новое хобби:', myHobby);
// myHobby = 'рисование'; 
console.log('Этот код не выполнится');

//2
type Extra= 'математика' | 'физика' | 'робототехника' | 'шахматы';
type Facultative= Hobby | Extra;

const v1: Facultative= 'танцы';      
const v2: Facultative= 'робототехника'; 
const v3: Facultative= 'игры';        
const v4: Facultative= 'физика';    
    console.log(v1, v2, v3, v4);

//3
type students='stud1'|'stud2';
let stud1 = {
    name: 'Елена',
    age: 19,
    facultative: 'музыка'
} 

let stud2 = {
    name: 'Дмитрий',
    age: 21,
    facultative: 'физика'
} 

//4
    interface studenty {
    name: string;
    age: number;
    facultative: string;
}


const stud11: studenty  = {
    name: 'елена',
    age: 19,
    facultative: 'музыка'
};
const stud12: studenty  = {
    name: 'Дмитрий',
     age: 21,
    facultative: 'физика'
};

//5
type Age = 16 | 17 | 18 | 19;

type Student = {
    name: string;
    age: Age;
};


const s1: Student = { name: 'еленааа', age: 19 };
const s2: Student = { name: 'Ольгаа', age: 17 };

// недопустимые
// const s3: Student = { name: 'Петр', age: 30 }; // 30 не в Age
// const s4: Student = { name: 'Иван', age: 15 }; // 15 не в Age

console.log(s1, s2);

type group='a'| 'b' | 'c';

type Stu = {
    name: string;
    age: Age;
    group:group
};
const st1: Stu = { name: 'еленааа', age: 19 , group:'c'};//все хорошо
// const st2: Stu = { name: 'еленааа', age: 19 , group:'м'};//м не может быть назначен

// 7
class StudentClass {
    name!: string;
    age!: Age;
    facultative!: Facultative;
    info(): string {
        return `Привет, я ${this.name}, мне ${this.age} лет, лююблю ${this.facultative}`;
    }
    constructor(name: string, age: Age, facultative: Facultative) {
        this.name = name;
        this.age = age;
        this.facultative = facultative;
    }
}
const student1 = new StudentClass('Анна', 19, 'танцы');
const student2 = new StudentClass('Максим', 17, 'робототехника');

//9
class School {
    students: StudentClass[] = [];

    addStudent(student: StudentClass) {
        this.students.push(student);
    }
     listNames(): string[] {
        return this.students.map(student => student.name);
    }
     countByFacultative(f: Facultative): number {
        return this.students.filter(s => s.facultative === f).length;
    }
    findByName(name: string): StudentClass | null {
    return this.students.find(s => s.name === name) || null;
}
removeByName(name: string): boolean {
    const index = this.students.findIndex(s => s.name === name);
    if (index !== -1) {
        this.students.splice(index, 1);
        return true;
    }
    return false;
}
}

const school = new School();
school.addStudent(new StudentClass('kolya', 19, 'танцы'));
school.addStudent(new StudentClass('jack', 18, 'робототехника'));
school.addStudent(new StudentClass('vivo', 17, 'музыка'));

console.log(school.students);
const names: string[] = school.listNames();
console.log(names); 
console.log(school.countByFacultative('танцы')); 
console.log(school.countByFacultative('спорт'));//11

console.log(school.findByName('Анна'));    // 12
console.log(school.findByName('Петр'));

type SchoolEvent= 
    | { type: "add"; student: StudentClass }
    | { type: "remove"; name: string };

function handleEvent(school: School, event: SchoolEvent) {
    if (event.type === "add") {
        school.addStudent(event.student);
        console.log(`+ ${event.student.name}`);
    } else {
        const i = school.students.findIndex(s => s.name === event.name);
        if (i !== -1) {
            school.students.splice(i, 1);
            console.log(`- ${event.name}`);
        }
    }
}
const s = new School();
handleEvent(s, { type: "add", student: new StudentClass('Анна', 19, 'танцы') });
handleEvent(s, { type: "remove", name: "Анна" });

const schoole = new School();
school.addStudent(new StudentClass('Анна', 19, 'танцы'));
school.addStudent(new StudentClass('Максим', 17, 'робототехника'));

console.log(school.removeByName('Анна'));   
console.log(school.removeByName('Петр'));    //ошиька
console.log(school.students); 




type Level = 1 | 2 | 3 | 4;

function nextLevel(level: Level): Level {
    if (level === 4) return 4;
    return (level + 1) as Level;
}

console.log(nextLevel(1)); 
console.log(nextLevel(2)); 
console.log(nextLevel(3)); 
console.log(nextLevel(4)); 

// Ошибка - недопустимый уровень
// nextLevel(5);