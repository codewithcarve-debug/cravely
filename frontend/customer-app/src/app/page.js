"use client";
import { Button, Col, Container, Row } from 'react-bootstrap';
import Image from 'next/image';
import styles from './login.module.scss'
import Fontawesome from '@/components/Fontawesome';
import LoginForm from '@/components/LoginForm';
import { useState } from 'react';
import MobileLogin from '@/components/MobileLogin';

export default function Home() {
  const [isPhoneLogin, setIsPhoneLogin] = useState(false)
  const [mobileBackButton, setMobileBackButton] = useState(true)

  const togglwMobileBackButton = (val) => {
    setMobileBackButton(val)
  }

  return (
    <Container as="main" fluid={true} className='h-100 h-mob-auto'>
      <Row className='h-100 h-mob-auto'>
        <Col sm={12} md={5} className='h-100 h-mob-auto g-0'>
          <div className={styles.loginBannerImg}>
            <Image
              src="https://themes.pixelstrap.com/zomo-app/assets/images/background/login-img.jpg"
              alt="Login background"
              width={1200}
              height={800}
            />
            <div className={`${styles.sauceDrips} d-md-none`}>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </Col>
        <Col sm={12} md={7} className='h-100 h-mob-auto g-0'>
          <div className='d-flex align-items-center justify-content-center flex-column h-100 h-mob-auto text-center pt-3 '>
            <div className={styles.loginWrapper}>
              <h1>Welcome Back!</h1>
              <p className='text-muted small w-80 mx-auto'>Your next delicious experience is waiting for you.</p>

              {
                !isPhoneLogin && (
                  <>
                    <div className={`${styles.otherLogin} mx-auto`}>
                      <Button variant='outline-secondary'>
                        <Fontawesome type='brands' icon='apple' />
                        Apple
                      </Button>
                      <Button variant='outline-secondary'>
                        <Fontawesome type='brands' icon='google' />
                        Google
                      </Button>
                      <Button variant='outline-secondary' onClick={() => setIsPhoneLogin(true)}>
                        <Fontawesome type='solid' icon='phone' />
                        Phone
                      </Button>
                    </div>

                    <div className='or'></div>
                  </>
                )
              }

              {
                !isPhoneLogin ? (
                  <LoginForm />
                ) : (<>
                  <MobileLogin togglwMobileBackButton={togglwMobileBackButton} />

                  {
                    mobileBackButton && (
                      <Button variant='outline-primary' className='btn-icon mt-3' onClick={() => setIsPhoneLogin(false)}>
                        <Fontawesome type='solid' icon='chevron-left' />
                      </Button>
                    )
                  }

                </>)
              }
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
