import { LightningElement, wire } from 'lwc';

import {publish,MessageContext} from 'lightning/messageService';

import ACCOUNTMC from '@salesforce/messageChannel/AccountMessageChannel__c';
 
export default class PublisherComponent extends LightningElement {

    @wire(MessageContext)
    messageContext;

    handleClick() {

        const payload = {accountId: '001XYZ123'
            
        };

        publish(
            this.messageContext,
            ACCOUNTMC,
            payload
        );

        console.log('Message Published');
    }
}