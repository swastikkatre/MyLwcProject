import { LightningElement,wire} from 'lwc'
import AccountData from '@salesforce/apex/AccountDataForLwc.accountData'

const AccColoumns = [
    {label : 'Name', fieldName : 'Name'},
    {label : 'Phone', fieldName : 'Phone'},
    {label : 'AnnualRevenue', fieldName : 'AnnualRevenue'}
]

export default class WireDemoExample extends LightningElement {


    Records = [];
    columns = AccColoumns;
  
    @wire(AccountData)
    AccountMethod({data,error}){ //AccountMethod ye automatically create hui method hoti.

        if(data)
        {
            this.Records = data; //list of Account Records
        }
        else{
            console.log('error occured');
        }
    }


}