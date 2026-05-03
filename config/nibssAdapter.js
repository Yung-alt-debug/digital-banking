const axios = require('axios');
const { application } = require('express');

const baseurl = 'https://nibssbyphoenix.onrender.com/api'

const api = axios.create({
    baseURL: baseURL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },     
});

exports.createAccount = async (accountData) => {
    try {
        const response = await api.post('/accounts', accountData);
        return response.data;
    } catch (error) {
        console.error('Error creating account:', error);
        throw error;
    }};

exports.validateBvn = async (bvn) => {
    try {
        const response = await api.post('/nibss/bvn', { bvn });
        return response.data;
    } catch (error) {
        console.error('Error validating BVN:', error);
        throw error;
    }
};

exports.validateNin = async (nin) => {
    try {
        const response = await api.post('/nibss/nin', { nin });
        return response.data;
    } catch (error) {
        console.error('Error validating NIN:', error);
        throw error;
    }
};

exports.getAccountDetails = async (accountNumber) => {
    try {
        const response = await api.get(`/accounts/${accountNumber}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching account details:', error);
        throw error;
    }
};

exports.getTransactionHistory = async (accountNumber) => {
    try {
        const response = await api.get(`/accounts/${accountNumber}/transactions`);
        return response.data;
    } catch (error) {
        console.error('Error fetching transaction history:', error);
        throw error;
    }
};

exports.initiateTransfer = async (transferData) => {
    try {
        const response = await api.post('/transfers', transferData);
        return response.data;
    } catch (error) {
        console.error('Error initiating transfer:', error);
        throw error;
    }
};

exports.getTransferStatus = async (transferId) => {
    try {
        const response = await api.get(`/transfers/${transferId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching transfer status:', error);
        throw error;
    }
};

exports.getBankList = async () => {
    try {
        const response = await api.get('/banks');
        return response.data;
    } catch (error) {
        console.error('Error fetching bank list:', error);
        throw error;
    }
};



exports.createCustomer = async (customerData) => {
    try {
        const response = await api.post('/customers', customerData);
        return response.data;
    } catch (error) {
        console.error('Error creating customer:', error);
        throw error;
    };

};

exports.getCustomerDetails = async (customerId) => {
    try {
        const response = await api.get(`/customers/${customerId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching customer details:', error);
        throw error;
    }
};

exports.updateCustomer = async (customerId, updateData) => {
    try {
        const response = await api.put(`/customers/${customerId}`, updateData);
        return response.data;
    } catch (error) {
        console.error('Error updating customer:', error);
        throw error;
    }
};

exports.deleteCustomer = async (customerId) => {
    try {
        const response = await api.delete(`/customers/${customerId}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting customer:', error);
        throw error;
    }
};

