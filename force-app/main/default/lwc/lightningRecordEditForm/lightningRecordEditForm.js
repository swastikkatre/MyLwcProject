import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import AccObjName from '@salesforce/schema/Account';
import Name from '@salesforce/schema/Account.Name';
import Phone from '@salesforce/schema/Account.Phone';
import Rating from '@salesforce/schema/Account.Rating';
import Type from '@salesforce/schema/Account.Type';
import AccountNumber from '@salesforce/schema/Account.AccountNumber';

export default class LightningRecordEditForm extends LightningElement {

  ObjName = AccObjName;
  recordId = '001fj00000n5N1OAAU';
  isCheck=false;

  AccName =Name;
  AccPhone = Phone;
  AccRating = Rating;
  AccType = Type;
  AccAccountNum = AccountNumber;

  hadlersuccess(event){

         const ev = new ShowToastEvent({
                       title : 'Success',
                       message : 'Account Updated Successfully',
                       variant : 'success'
          });
        
                this.dispatchEvent(ev);
    }

  HandlerChange(event){
    this.recordId=event.target.value;
    this.isCheck=true;
  }
    
}