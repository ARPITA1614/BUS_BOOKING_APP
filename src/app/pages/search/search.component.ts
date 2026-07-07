import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, OnInit} from '@angular/core';
import { MasterService } from '../../service/master.service';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit{
  locations$: Observable<any[]>=new Observable<any[]>;
  mastersrv=inject(MasterService);
  busList:any[]=[];
  searchObj: any= {
    fromLocation:'',
    toLocation:'',
    travelDate:''
}
  
 ngOnInit(): void {
   this.getAllLocations();
 }

 getAllLocations(){
  this.locations$=this.mastersrv.getLocations();
 }

 onSearch(){
  const {fromLocation,toLocation,travelDate} = this.searchObj;
  this.mastersrv.searchBus(fromLocation,toLocation,travelDate).subscribe((res:any)=>{
   this.busList=res;
  });
 }
  
}
