import {FormGroup, Input, Label, Row, Col} from 'reactstrap';
import {ParameterSelect} from './Selects';

const fields = [
    ['name', 'Name'], ['surname', 'Surname'], ['email', 'Email', 'email'],
    ['institution', 'Institution'], ['faculty', 'Faculty'], ['department', 'Department'],
    ['iletisim', 'Mobile / GSM', 'tel'], ['address', 'Address', 'textarea']
];

export default function ProfileFields({data, setData}) {
    return <Row>
        {fields.map(([key, label, type]) => <Col md={key === 'address' ? 12 : 6} key={key}>
            <FormGroup>
                <Label htmlFor={`profile-${key}`}>{label}</Label>
                <Input id={`profile-${key}`} type={type || 'text'} value={data[key] || ''}
                    required={['name', 'surname', 'email'].includes(key)}
                    maxLength={key === 'address' ? 10000 : 256}
                    onChange={e => setData({[key]: e.target.value, ...(key === 'name' ? {first_name: e.target.value} : key === 'surname' ? {last_name: e.target.value} : {})})}/>
            </FormGroup>
        </Col>)}
        {[["utitle", "titlecon", "Title"], ["utype", "materialcon", "Type"], ["ugender", "gender", "Gender"]].map(([key, type, label]) =>
            <Col md={4} key={key}><FormGroup><Label>{label}</Label>
                <ParameterSelect type={type} value={data[key]} onChange={value => setData({[key]: value, [key === 'utitle' ? 'u_title' : key === 'utype' ? 'u_type' : 'gender']: value?.id ?? null})}/>
            </FormGroup></Col>)}
    </Row>;
}
