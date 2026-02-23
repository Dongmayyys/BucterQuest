import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Logo from '@/layouts/components/Logo'
import UserMenu from '@/layouts/components/UserMenu'
import CustomSpin from '@/components/CustomSpin/CustomSpin'
import { Spin } from 'antd'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'

const MainLayout: React.FC = () => {
  const screenSpinning = useSelector((state: RootState) => state.utils.screenSpinning)
  return (
    <div className="custom-app">
      <header className="custom-header">
        <Logo />
        <UserMenu />
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="custom-footer">
        <div>
          问卷系统 &copy;2025 - present. Created by <Link to="mailto:dongmayyys@qq.com">Dongmayyys</Link>
        </div>
        {/* <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">
          
        </a> */}
      </footer>
      <Spin indicator={<CustomSpin />} spinning={screenSpinning} fullscreen />
    </div>
  )
}

export default MainLayout
