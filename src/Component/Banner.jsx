import React from 'react';
import { NavLink } from 'react-router';

const Banner = () => {
    return (
        <div>
            <nav>
                <NavLink to='/home'><button>home</button></NavLink>

                <NavLink to='/sidbar'><button>sidbar</button></NavLink>
                
                <NavLink to='/login'><button>login</button></NavLink>
            </nav>
        </div>
    );
};

export default Banner;