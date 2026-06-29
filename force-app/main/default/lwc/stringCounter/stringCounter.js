import { LightningElement } from 'lwc';

export default class StringCounter extends LightningElement {

    Counter = '';
    Name = ''; //R

    HandlerNameChange(event){

        this.Name = event.target.value; //R
        this.Counter = this.Name.length; //1
    }
}
