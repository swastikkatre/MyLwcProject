import { LightningElement } from 'lwc';
import accObjectName from '@salesforce/schema/Account'
import AccName from '@salesforce/schema/Account.Name'
import AccPhone from '@salesforce/schema/Account.Phone'
import AccRating from '@salesforce/schema/Account.Rating'
import AccType from '@salesforce/schema/Account.Type'

export default class lightningRecordForm extends LightningElement {

     objectName = accObjectName;
     recordId = '001fj00000WuoB0AAJ';

     Accfields = [AccName,AccPhone,AccRating,AccType];
}