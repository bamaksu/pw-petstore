import { test, expect, APIResponse } from '@playwright/test';


const baseURL = 'https://petstore.swagger.io/v2';
const username = 'user1';
const baseUser = {
  id: 100,
  username: username,
  firstName: 'Bambang',
  lastName: 'QA',
  email: 'bambang.qa@example.com',
  password: 'Qwerty123!',
  phone: '08123456789',
  userStatus: 0
};

test.describe('🐾 Petstore User API Automation (TypeScript)', () => {

  test('POST /user - Create user', async ({ request }) => {
    const response: APIResponse = await request.post(`${baseURL}/user`, { data: baseUser });

    // expect(response.status()).toBe(200);
    const resBody = await response.json();

    console.log('Create user response:', resBody);
    expect(resBody.message).toBe(String(baseUser.id));
  });

  test('GET /user/{username} - Get created user', async ({ request }) => {
    const response: APIResponse = await request.get(`${baseURL}/user/${username}`);
    expect(response.status()).toBe(200);

    const resBody = await response.json();
    console.log('Get user response:', resBody);

    expect(resBody.username).toBe(username);
    expect(resBody.email).toEqual(baseUser.email);
  });

  test('PUT /user/{username} - Update user info', async ({ request }) => {
    const updatedUser = { ...baseUser, email: 'updated.qa@example.com', firstName: 'Bambang Updated' };

    const response: APIResponse = await request.put(`${baseURL}/user/${username}`, { data: updatedUser });
    expect(response.status()).toBe(200);

    const resBody = await response.json();
    console.log('Update user response:', resBody);

    expect(resBody.message).toBe(String(baseUser.id));
  });

  test('GET /user/{username} - Verify updated user', async ({ request }) => {
    const response: APIResponse = await request.get(`${baseURL}/user/${username}`);
    expect(response.status()).toBe(200);

    const resBody = await response.json();
    console.log('Get updated user:', resBody);

    expect(resBody.email).toBe('updated.qa@example.com');
    expect(resBody.firstName).toBe('Bambang Updated');
  });

});
