import { Component } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  searchText: string = '';

  updatteSearchText(event: any) {
    this.searchText = event.target.value;
    //console.log(this.searchText);
  }

}
