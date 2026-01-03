import { useFormik } from 'formik';
import * as Yup from 'yup';
import { errorHelper } from '../../../utils/tools';

import { useDispatch } from 'react-redux';
import { addCategory } from '../../../store/actions/articles';

import { TextField, Button } from '@mui/material';

const AddCategory = () => {
  const dispatch = useDispatch();

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: { name: '' },
    validationSchema: Yup.object({
      name: Yup.string().required("Назва обов'язкова"),
    }),
    onSubmit: (values, { resetForm }) => {
      dispatch(addCategory(values));
      resetForm();
    },
  });

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        <div className="form-group">
          <TextField
            style={{ width: '100%' }}
            name="name"
            label="Введіть назву"
            variant="outlined"
            {...formik.getFieldProps('name')}
            {...errorHelper(formik, 'name')}
          />
        </div>
        <Button variant="contained" color="primary" type="submit">
          Додати категорію
        </Button>
      </form>
    </>
  );
};

export default AddCategory;
