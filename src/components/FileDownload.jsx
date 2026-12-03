import React, {Component} from 'react';
import {resolveFileUrl} from '../config/api.mjs';

export default class FileDownload extends Component {
  render() {
    return this.props.value && <div className={this.props.className + " my-1"} >
      <a href={resolveFileUrl(this.props.value.access_url || "/uploads/dosya/" + this.props.value.f_klasorismi + "/" + this.props.value.f_dosyaisimi)} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary"><i className="fa fa-download" /> {this.props.label}</a>
    </div>;
  }
}
