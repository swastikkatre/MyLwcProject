import { LightningElement } from 'lwc';
import objName from '@salesforce/schema/Account';
import name from '@salesforce/schema/Account.Name';
import Phone from '@salesforce/schema/Account.Phone'
import Rating from '@salesforce/schema/Account.Rating'
import Type from '@salesforce/schema/Account.Type'
import Accountnumber from '@salesforce/schema/Account.Accountnumber'

export default class LightningRecordViewForm extends LightningElement {

    ObjectName = objName;
    recordId = '001fj00000n5N1OAAU';
    isCheck=false;

    accName = name;
    accPhone = Phone;
    accRating = Rating;
    accType = Type;
    accAccountNum = Accountnumber;

    HandlerChange(event){
    this.recordId=event.target.value;
    this.isCheck=true;
   
}

}