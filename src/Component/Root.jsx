import React from 'react';
import Banner from './Banner';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            <Banner></Banner>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;