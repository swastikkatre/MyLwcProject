import { LightningElement } from 'lwc';
import getAccountsData from '@salesforce/apex/AccountContactControllerClass.getAccountData';

export default class WrapperClassAccountData extends LightningElement {

    records=[];
    error;

    connectedCallBack(){

        getAccountsData()
        .then(result => {
            this.records = result;
        })
        .catch(error => {
            this.error = error;
            console.error(error);
        });
    }




}