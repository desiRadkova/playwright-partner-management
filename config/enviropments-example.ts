export const environments = {
    dev: {
        baseUrl: 'https://dev.admin.avtoikonom.com',
        username: 'YOUR_USERNAME',
        password: 'YOUR_PASSWORD',
        requestUrl: '/requests',
        partnersUrl: '/partners'
    }
};

const environmentName = process.env.ENV || 'dev';

export const environment =
    environments[environmentName as keyof typeof environments];
