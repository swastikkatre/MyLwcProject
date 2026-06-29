import { LightningElement } from 'lwc';

export default class StringManipulation extends LightningElement {

    text='';
    result='';

    handleInputChange(event){
        this.text=event.target.value; //salesforce

    }
    toUpper(){
        this.result=this.text.toUpperCase();
    }
    toLower(){
        this.result=this.text.toLowerCase();
    }
    reverseText(){
        this.result=this.text.split('').reverse().join('');
    }
}