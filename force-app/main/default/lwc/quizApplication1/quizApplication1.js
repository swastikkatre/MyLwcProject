import { LightningElement } from 'lwc';

export default class QuizApplication1 extends LightningElement {

    selected = {};  //Question1 : A,  Question2 : A, Question3 : B
    correctanswers = 0;
    issubmit = false;

    quizQuestions = [
           {
               id: "Question1",
               question : "What is capital of India ??",
               answer : {
                           a: "Mumbai",
                           b: "Delhi",
                           c: "Nagpur"
               },
               correctAns:"b"
           },

            {
               id: "Question2",
               question : "What is capital of Maharashtra ??",
               answer : {
                           a: "Mumbai",
                           b: "Delhi",
                           c: "Nagpur"
               },
               correctAns:"a"
           },

            {
               id: "Question3",
               question : "What is capital of MP ??",
               answer : {
                           a: "Mumbai",
                           b: "Indore",
                           c: "Bhopal"
               },
               correctAns:"c"
           },

            {
               id: "Question4",
               question : "What is capital of UP ??",
               answer : {
                           a: "Lucknow",
                           b: "Banaras",
                           c: "Nagpur"
               },
               correctAns:"a"
           },

            {
               id: "Question5",
               question : "Who win world cup 2026 ??",
               answer : {
                           a: "India",
                           b: "New zeland",
                           c: "Australia"
               },
               correctAns:"a"
           },

            {
               id: "Question6",
               question : "How many total states in India ??",
               answer : {
                           a: "29",
                           b: "30",
                           c: "28"
               },
               correctAns:"c"
           },

            {
               id: "Question7",
               question : "Current Prime minister of India ??",
               answer : {
                           a: "Narendra Modi",
                           b: "DeRahul Gandhi",
                           c: "Amit shah"
               },
               correctAns:"a"
           },

            {
               id: "Question8",
               question : "Current cm of Maharashtra ??",
               answer : {
                           a: "Devendra Fadavnis",
                           b: "Nitin Gadkari",
                           c: "Udhav Thakre"
               },
               correctAns:"a"
           },
    ]

    handlerChange(event){
        const name = event.target.name; //Question1
        const value = event.target.value; //b
        this.selected = {...this.selected, [name] : value};
    }

    submitHandler(event){
         
         event.preventDefault();
         let correct = this.quizQuestions.filter( item => this.selected[item.id] === item.correctAns);                                               
         this.correctanswers =  correct.length; //6
         this.issubmit =true; 
    }

    resetHandler(){

    }
}