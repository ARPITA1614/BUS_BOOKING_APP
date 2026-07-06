import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class MasterService {

  apiUrl: string ='https://projectapi.gerasim.in/api/BusBooking/';
  constructor(private http:HttpClient){}   //Object of httpservice
  
  getLocations():Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl+"GetBusLocations")
  }

  searchBus(from:number,to:number,travelDate:string){
    return this.http.get<any[]>(`${this.apiUrl}searchBus?fromLocation=${from}&toLocation=${to}&travelDate=${travelDate}`)
  }

  getscheduleById(id:number){
    return this.http.get<any[]>(this.apiUrl+"GetBusScheduleById="+id)
  }

  getbookedSeats(id:number){
    return this.http.get<any[]>(this.apiUrl+"getBookedSeats?shceduleId="+id)
  }
}
