import { Routes } from '@angular/router';
import { BookingComponent } from './pages/booking/booking.component';
import { SearchComponent } from './pages/search/search.component';
import { FilterResultComponent } from './pages/filter-result/filter-result.component';
import { MyBookingsComponent } from './pages/my-bookings/my-bookings.component';

export const routes: Routes = [
    { path: "", redirectTo:"search", pathMatch:"full" }, 
    { path: "booking/:id", component: BookingComponent },
    { path: "search", component: SearchComponent },
    { path: "search-result", component: FilterResultComponent },
    { path: "my-bookings", component: MyBookingsComponent }
]; 
