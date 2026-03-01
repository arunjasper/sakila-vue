
export class ApiService {
  url = 'http://localhost:2400';
  moviesUrl: string = this.url + '/films';
  actorsUrl: string = this.url + '/actors';
  filmActorsUrl: string = this.url + '/films/actor'
  categoriesUrl: string = this.url + '/categories';
  storesUrl: string = this.url + '/stores';
  rentalsUrl: string = this.url + '/rentals';
  customerRentalUrl: string = this.url + '/rentals/customer';
  customersUrl: string = this.url + '/customers';
}
