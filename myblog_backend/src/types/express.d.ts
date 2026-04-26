import {IUserPayload} from './index';

declare global{
    namespace Exress{
        interface Request {
            user?: IUserPayload;
        }
    }
}

export {};