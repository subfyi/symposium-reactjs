import React from 'react';
import {Button, CardFooter, Col, Input, Row} from 'reactstrap';
import {AuthorSelect} from "../../components/Selects";
import {CheckBox, Validator} from 'react-admin-base-bootstrap';
import {MultiValue} from 'react-admin-base';
import {ValueValidator} from 'react-admin-base-bootstrap/lib/esm/Components/Validator'
import {useUser} from "../../components/UserProvider";

export default function AuthorSelector({value, onChange, disabled = false}) {
    const onChangeOriginal = onChange;
    const user = useUser();

    return <>
        <ValueValidator name="authors" type="required" value={(value || []).length ? 'a' : ''}>
            <div className="table-responsive symposium-author-table" role="region" aria-label="Paper authors" tabIndex={0}>
            <table className="table tablo mb-0">
                <thead>
                <tr>
                    <th style={{width: '5%'}}>#</th>
                    <th style={{width: '25%'}}>Mail</th>
                    <th style={{width: '25%'}}>Name</th>
                    <th style={{width: '25%'}}>Surname</th>
                    <th style={{width: '10%'}}>Correspond</th>
                    <th style={{width: '10%'}}>Presenter</th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                <MultiValue value={value} onChange={onChange} add={false}>
                    {
                        (author, onChange, index) => <>
                            <tr>
                                <td rowSpan="2">{index + 1}
                                    <div className="d-flex gap-1 mt-1">
                                        <Button type="button" size="sm" outline disabled={disabled || index === 0} title="Move author up" aria-label="Move author up"
                                            onClick={() => { const next = [...value]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; onChangeOriginal(next); }}><i className="fa fa-arrow-up"/></Button>
                                        <Button type="button" size="sm" outline disabled={disabled || index === value.length - 1} title="Move author down" aria-label="Move author down"
                                            onClick={() => { const next = [...value]; [next[index + 1], next[index]] = [next[index], next[index + 1]]; onChangeOriginal(next); }}><i className="fa fa-arrow-down"/></Button>
                                    </div>
                                </td>
                                <td>
                                    <Validator name="author.email" type="required">
                                        <AuthorSelect
                                            value={(author.email && {
                                                first_name: author.first_name,
                                                last_name: author.last_name,
                                                email: author.email
                                            }) || null}
                                            disabled={disabled || !(user.role >= 1)}

                                            onChange={value => {
                                                const updateObj = {};
                                                if (value && value.first_name) {
                                                    updateObj.first_name = value.first_name;
                                                    updateObj.last_name = value.last_name;
                                                    updateObj.adress = value.adress;
                                                }

                                                updateObj.email = value && (value.email || value.label || value);
                                                onChange({...author, ...updateObj});
                                            }}
                                        />
                                    </Validator>
                                </td>
                                <td>
                                    <Validator name="author.first_name" type="required">
                                        <Input type="text"
                                               disabled={disabled || !(user.role >= 1)}
                                               value={author.first_name || ''} onChange={a => onChange({...author, first_name: a.currentTarget.value})}/>
                                    </Validator>
                                </td>
                                <td>
                                    <Validator name="author.last_name" type="required">
                                        <Input type="text"
                                               disabled={disabled || !(user.role >= 1)}
                                               value={author.last_name || ''} onChange={a => onChange({...author, last_name: a.currentTarget.value})}/>
                                    </Validator>
                                </td>
                                <td className="text-center">
                                    <ValueValidator name="correspond" value={value.find(a => a.correspond) || null} type="required">
                                        <CheckBox
                                            id={'correspond' + index}
                                            type="radio"
                                            checked={!!author.correspond}
                                            disabled={disabled || !(user.role >= 1)}
                                            onChange={_ => {
                                                onChangeOriginal(value.map(old => old === author ? {
                                                    ...old,
                                                    correspond: !old.correspond
                                                } : {
                                                    ...old,
                                                    correspond: false
                                                }))
                                            }}
                                        />
                                    </ValueValidator>
                                </td>
                                <td className="text-center">
                                    <ValueValidator name="presenter" value={value.find(a => a.presenter) || null} type="required">
                                        <CheckBox
                                            id={'presenter' + index}
                                            type="radio"
                                            checked={!!author.presenter}
                                            disabled={disabled || !(user.role >= 1)}
                                            onChange={_ => {
                                                onChangeOriginal(value.map(old => old === author ? {
                                                    ...old,
                                                    presenter: !old.presenter
                                                } : {
                                                    ...old,
                                                    presenter: false
                                                }))
                                            }}
                                        />
                                    </ValueValidator>
                                </td>
                                <td rowSpan="2">
                                    <Button type="button" size="sm" outline color="danger" disabled={disabled} title="Remove author" aria-label="Remove author"
                                            onClick={() => onChange(null)}>
                                        <i className="fa fa-trash"/>
                                    </Button>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan="5">
                                    <Validator name="author.adress" type="required">
                                        <Input placeholder="Affiliation Adress" type="text"
                                               disabled={disabled || !(user.role >= 1)}
                                               value={author.adress || ''} onChange={a => onChange({...author, adress: a.currentTarget.value})}/>
                                    </Validator>
                                </td>
                            </tr>
                        </>
                    }
                </MultiValue>

                </tbody>
            </table>
            </div>
        </ValueValidator>
        <CardFooter>
            <Row>
                <Col md="3"/>
                <Col md="6">
                    <Button type="button" color="primary"
                            disabled={disabled || !(user.role >= 1)}
                            block onClick={a => onChange((value || []).concat([{presenter: false, correspond: false}]))}>Add Author</Button>
                </Col>
            </Row>
        </CardFooter>
    </>
}
