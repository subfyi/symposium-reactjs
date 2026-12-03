import {useEntity} from 'react-admin-base';
import {ModalEntityEditor} from 'react-admin-base-bootstrap';
import {FormGroup, Input, Label, ModalBody} from 'reactstrap';
import ProfileFields from '../../components/ProfileFields';

export default function UserEntity({url, onReload, id}) {
    const entity = useEntity('/user', id, {type: 1});
    const [data, setData] = entity;
    if (!data) return null;
    return <ModalEntityEditor size="xl" title="User Management" url={url} onReload={onReload} entity={entity}>
        <ModalBody>
            <ProfileFields data={data} setData={setData}/>
            <FormGroup><Label htmlFor="user-type">Role</Label>
                <Input id="user-type" type="select" value={data.type ?? 1} onChange={e => setData({type: Number(e.target.value)})}>
                    <option value={1}>Member</option><option value={1024}>Administrator</option>
                </Input></FormGroup>
            <FormGroup><Label htmlFor="user-password">Password</Label>
                <Input id="user-password" type="password" autoComplete="new-password" required={!id} minLength={12} maxLength={256}
                    value={data.password || ''} onChange={e => setData({password: e.target.value})}/></FormGroup>
        </ModalBody>
    </ModalEntityEditor>;
}
