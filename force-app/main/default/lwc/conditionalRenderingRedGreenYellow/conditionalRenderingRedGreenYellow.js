import { LightningElement } from 'lwc';

export default class ConditionalRenderingRedGreenYellow extends LightningElement {

    isRed = false;
    isGreen = false;
    isBlue = false;

    HandlerClickRed(){
        this.isRed = true;
        this.isGreen = false;
        this.isBlue = false;
    }

    HandlerClickGreen(){
        this.isRed = false;
        this.isGreen = true;
        this.isBlue = false;
    }

    HandlerClickBlue(){
        this.isRed = false;
        this.isGreen = false;
        this.isBlue = true;
    }
}