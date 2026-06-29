import { LightningElement, wire } from 'lwc';

import {
    subscribe,
    unsubscribe,
    MessageContext
} from 'lightning/messageService';

import ACCOUNTMC
from '@salesforce/messageChannel/AccountMessageChannel__c';

export default class SubscriberComponent extends LightningElement {

    accountId;

    subscription = null;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {

        this.subscribeToMessageChannel();
    }

    subscribeToMessageChannel() {

        if (!this.subscription) {

            this.subscription = subscribe(

                this.messageContext,

                ACCOUNTMC,

                (message) => {
                    this.accountId = message.accountId;
                }
            );
        }
    }

    disconnectedCallback() {

        unsubscribe(this.subscription);

        this.subscription = null;
    }
}