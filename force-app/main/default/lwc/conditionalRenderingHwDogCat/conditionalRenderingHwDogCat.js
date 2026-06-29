import { LightningElement } from 'lwc';

export default class ConditionalRenderingHwDogCat extends LightningElement {
    isCheck=true;

    HandlerDog(){
        this.isCheck=true;
    }
    HandlerCat(){
        this.isCheck=false;
    }
}

   