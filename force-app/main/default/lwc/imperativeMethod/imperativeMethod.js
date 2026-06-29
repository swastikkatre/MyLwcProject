import { LightningElement } from 'lwc';
import accountData from '@salesforce/apex/AccountDataForLwc.accountData'

const columns = [
           { label: 'Name', fieldName: 'Name' },
           { label: 'Phone', fieldName: 'Phone' },
           { label: 'Rating', fieldName: 'Rating' },
];

export default class imperativeMethod extends LightningElement {

    Records = [];
    Acccolumns = columns;

    connectedCallback(){
        this.fetchAccountData();
    }

    fetchAccountData(){

          accountData()
          .then(result => {
               this.Records = result;
          })

          .catch(error=>{
                console.log('error has occured');
          })
    }

}