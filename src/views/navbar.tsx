import React from 'react';

const NavBar: React.FC = () => {
    return (
        <div className="navbar">
            <nav>
                <h1>Bacon</h1>
                <div>
                    <ul>
                        <li>HOME</li>
                        <li>PROJECTS</li>
                        <li>ABOUT ME</li>
                    </ul>
                </div>
            </nav>
            
            <main>
                <h2>歡迎來到我的成長日誌！</h2>
                <p>這是主頁內容</p>
                <h5>更新測試</h5>
            </main>
        </div>
    )
}

export default NavBar;