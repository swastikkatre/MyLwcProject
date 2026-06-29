import { LightningElement,api} from 'lwc';

export default class CalculatorChildToParentCompo extends LightningElement {
   @api num1;
  @api num2;
  result;

   sumhandler(){
         this.result = parseInt(this.num1) + parseInt(this.num2);
   }

   subhandler(){
        this.result = this.num1 - this.num2;
   }

   mulhandler(){
        this.result = this.num1 * this.num2;
   }

   divhandler(){
        this.result = this.num1 / this.num2;
   }
}