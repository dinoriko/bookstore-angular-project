import { HttpInterceptorFn } from '@angular/common/http';
export const authInterceptor: HttpInterceptorFn = (req,next)=> next(req.clone({setHeaders:{'X-Demo-Auth': localStorage.getItem('bookstore-auth')==='true' ? 'authenticated':'guest'}}));
