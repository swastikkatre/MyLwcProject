import { LightningElement ,api} from 'lwc';

export default class apiChildComponent extends LightningElement {

  @api firstname = 'Mayur';
  @api lastname = 'Varma';
    
}