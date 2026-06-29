import { LightningElement, track, wire } from 'lwc';
import getAccounts from '@salesforce/apex/getAccountsClass.getAccountMethod';

export default class SearchAccount extends LightningElement {

    @track searchKey = '';
    @track accounts = [];
    @track filteredAccounts = [];

    // Fetch data from Apex
    @wire(getAccounts)
    wiredAccounts({ data, error }) {
        if (data) {
            this.accounts = data;
            this.filteredAccounts = data; // initially show all
        } else if (error) {
            console.error('error occoured');
        }
    }

    // Handle search input
    handleSearch(event) {
        this.searchKey = event.target.value.toLowerCase();

        this.filteredAccounts = this.accounts.filter(acc =>
            acc.Name.toLowerCase().includes(this.searchKey)
        );
    }
}