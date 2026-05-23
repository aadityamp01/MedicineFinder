import {
  HttpInterceptorFn
} from '@angular/common/http';

import { finalize } from 'rxjs/operators';

export const loadingInterceptor:
HttpInterceptorFn = (req, next) => {

  console.log('Request started');

  return next(req).pipe(

    finalize(() => {

      console.log('Request finished');

    })
  );
};