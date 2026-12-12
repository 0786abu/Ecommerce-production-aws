
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
 stages: [
    { duration: '30s', target: 100 },
    { duration: '30s', target: 200 },
    { duration: '30s', target: 300 },
    { duration: '30s', target: 500 },
    { duration: '1m', target: 500 },
    { duration: '30s', target: 0 },
  ],
};

export default function () {
  const res = http.get('http://16.179.189.77/api/product/products');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}
