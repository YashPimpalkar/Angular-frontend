import { Employee } from './employee';

describe('Employee', () => {
  it('should create an instance', () => {
    const emp = new Employee();
    expect(emp).toBeTruthy();
  });
});
