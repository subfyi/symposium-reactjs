import {useState} from 'react';
import {useAuth, useEntity} from 'react-admin-base';
import {EntityEditor, LoadingButton} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-tabler';
import {Alert, Card, CardBody, Form, FormGroup, Input, Label} from 'reactstrap';
import ProfileFields from '../../components/ProfileFields';

export default function Profile() {
    const entity = useEntity('/user', 'me');
    const [data, setData] = entity;
    const [api] = useAuth();
    const [passwords, setPasswords] = useState({current_password: '', new_password: ''});
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const [changed, setChanged] = useState(false);

    async function changePassword(event) {
        event.preventDefault(); setBusy(true); setError(null); setChanged(false);
        try {
            await api.tokenized.post('/user/me/password', passwords);
            setPasswords({current_password: '', new_password: ''}); setChanged(true);
        } catch (e) { setError(e.message); } finally { setBusy(false); }
    }
    return <Breadcrumb title="Profile" data={[{href: '/profile', name: 'Profile'}]}>
        <EntityEditor entity={entity}><Card><CardBody><ProfileFields data={data || {}} setData={setData}/></CardBody></Card></EntityEditor>
        <section className="mt-4">
            <h2 className="h3">Change Password</h2>
            <Form onSubmit={changePassword}>
                <FormGroup><Label htmlFor="current-password">Current password</Label>
                    <Input id="current-password" type="password" autoComplete="current-password" required disabled={busy}
                        value={passwords.current_password} onChange={e => setPasswords({...passwords, current_password: e.target.value})}/></FormGroup>
                <FormGroup><Label htmlFor="new-password">New password</Label>
                    <Input id="new-password" type="password" autoComplete="new-password" minLength={12} maxLength={256} required disabled={busy}
                        value={passwords.new_password} onChange={e => setPasswords({...passwords, new_password: e.target.value})}/></FormGroup>
                {error && <Alert color="danger">{error}</Alert>}
                {changed && <Alert color="success">Password changed.</Alert>}
                <LoadingButton type="submit" loading={busy} color="primary">Change Password</LoadingButton>
            </Form>
        </section>
    </Breadcrumb>;
}
