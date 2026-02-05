import { Form } from 'antd';
import { Checkbox } from 'antd';
import { FC, ReactNode } from 'react';
import loginContext from './context';
import {Container, Element} from "@brushes/component-core";
import {Text} from "../../basic";

const Protocol: FC<{ children: ReactNode; isNeedRegister: boolean; actionImpl: (e: string) => void }> = ({ actionImpl, children, isNeedRegister }) => {
    const { mode } = loginContext.useOpenValues();
    return (
        <div className="bottom-protocol">
            {['update'].includes(mode) ? (
                <div></div>
            ) : (
                <Form.Item name="protocol1" valuePropName="checked" rules={[{ required: true, message: '请勾选协议' }]}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                            <Checkbox>
                                <Element id={'infoText'} canvas is={Container}>
                                    <Text text={'阅读并同意'}></Text>
                                </Element>
                            </Checkbox>
                            <Element width={180} id={'info'} canvas is={Container}></Element>
                    </div>

                </Form.Item>
            )}
            <Element width={100} id={'register'} canvas is={Container}></Element>
            {/*{ isNeedRegister && <a onClick={() => actionImpl(to)} className="login-form-forgot margin-top">*/}
            {/*    {textInfo}*/}
            {/*</a> }*/}
        </div>
    );
};

export default Protocol;
