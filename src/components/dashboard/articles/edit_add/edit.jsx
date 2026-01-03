import { useEffect, useRef, useState } from 'react';
import { AdminTitle, errorHelper, Loader } from '../../../../utils/tools';
import { useNavigate, useParams } from 'react-router';

/// FORMIK
import { formValues, validation } from './validationSchema';
import { useFormik, FieldArray, FormikProvider } from 'formik';

import WYSIWYG from '../../../../utils/form/tiptap';

/// REDUX
import {
  getCategories,
  getAdminArticle,
  updateArticle,
} from '../../../../store/actions/articles';
import { useSelector, useDispatch } from 'react-redux';

// MUI
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import AddIcon from '@mui/icons-material/Add';

const EditArticle = () => {
  const articles = useSelector((state) => state.articles);
  const dispatch = useDispatch();
  const actorsValue = useRef();
  let navigate = useNavigate();

  //// EDIT
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(formValues);
  const [editorContent, setEditorContent] = useState(null);
  let { articleId } = useParams();
  //// EDIT

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: formData,
    validationSchema: validation,
    onSubmit: (values) => {
      ////
      dispatch(updateArticle({ values, articleId }));
    },
  });

  const handleEditorState = (state) => {
    formik.setFieldValue('content', state, true);
  };

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getAdminArticle(articleId))
      .unwrap()
      .then((response) => {
        if (response.category) {
          response.category = response.category._id;
        }
        setFormData(response);
        setEditorContent(response.content);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <AdminTitle title="Редагувати статтю" />
      {loading ? (
        <Loader />
      ) : (
        <form className="mt-3 article_form" onSubmit={formik.handleSubmit}>
          <div className="form-group">
            <TextField
              style={{ width: '100%' }}
              name="title"
              label="Вкажіть заголовок"
              variant="outlined"
              {...formik.getFieldProps('title')}
              {...errorHelper(formik, 'title')}
            />
          </div>

          {editorContent ? (
            <div className="form-group">
              <WYSIWYG
                editorContent={editorContent}
                setEditorState={(state) => handleEditorState(state)}
              />
            </div>
          ) : null}

          <div className="form-group">
            <TextField
              style={{ width: '100%' }}
              name="excerpt"
              label="Введіть короткий опис"
              variant="outlined"
              {...formik.getFieldProps('excerpt')}
              {...errorHelper(formik, 'excerpt')}
              multiline
              rows={4}
            />
          </div>

          <Divider className="mt-3 mb-3" />

          <div className="form-group">
            <TextField
              style={{ width: '100%' }}
              name="score"
              label="Вкажіть рейтинг"
              variant="outlined"
              {...formik.getFieldProps('score')}
              {...errorHelper(formik, 'score')}
            />
          </div>

          <div className="form-group">
            <FormikProvider value={formik}>
              <FieldArray
                name="actors"
                render={(arrayHelpers) => (
                  <div>
                    <Paper className="actors_form">
                      <InputBase
                        inputRef={actorsValue}
                        className="input"
                        placeholder="Додайте ім'я актора"
                      />
                      <IconButton
                        onClick={() => {
                          if (actorsValue.current.value !== '') {
                            arrayHelpers.push(actorsValue.current.value);
                          }
                          actorsValue.current.value = '';
                        }}
                      >
                        <AddIcon />
                      </IconButton>
                    </Paper>

                    {formik.errors.actors && formik.touched.actors ? (
                      <FormHelperText error={true}>
                        {formik.errors.actors}
                      </FormHelperText>
                    ) : null}

                    <div className="chip_container">
                      {formik.values.actors.map((actor, index) => (
                        <div key={index}>
                          <Chip
                            label={`${actor}`}
                            color="primary"
                            onDelete={() => arrayHelpers.remove(index)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              />
            </FormikProvider>
          </div>

          <div className="form-group">
            <TextField
              style={{ width: '100%' }}
              name="director"
              label="Вкажіть режисера"
              variant="outlined"
              {...formik.getFieldProps('director')}
              {...errorHelper(formik, 'director')}
            />
          </div>

          <Divider className="mt-3 mb-3" />

          <FormControl fullWidth>
            <InputLabel>Оберіть статус</InputLabel>
            <Select
              name="status"
              label="Оберіть статус"
              {...formik.getFieldProps('status')}
              error={
                formik.errors.status && formik.touched.status ? true : false
              }
            >
              <MenuItem value="">
                <em>Відсутній</em>
              </MenuItem>
              <MenuItem value="draft">Проект</MenuItem>
              <MenuItem value="public">Опублікований</MenuItem>
            </Select>
            {formik.errors.status && formik.touched.status ? (
              <FormHelperText error={true}>
                {formik.errors.status}
              </FormHelperText>
            ) : null}
          </FormControl>

          <Divider className="mt-3 mb-3" />

          <FormControl fullWidth>
            <InputLabel>Оберіть категорію</InputLabel>
            <Select
              name="category"
              label="Оберіть категорію"
              {...formik.getFieldProps('category')}
              error={
                formik.errors.category && formik.touched.category ? true : false
              }
            >
              <MenuItem value="">
                <em>Відсутня</em>
              </MenuItem>
              {articles.categories
                ? articles.categories.map((item) => (
                    <MenuItem key={item._id} value={item._id}>
                      {item.name}
                    </MenuItem>
                  ))
                : null}
            </Select>
            {formik.errors.category && formik.touched.category ? (
              <FormHelperText error={true}>
                {formik.errors.category}
              </FormHelperText>
            ) : null}
          </FormControl>

          <Divider className="mt-3 mb-3" />

          {articles.loading ? (
            <Loader />
          ) : (
            <Button variant="contained" color="primary" type="submit">
              <span>Оновити статтю</span>
            </Button>
          )}
        </form>
      )}
    </>
  );
};

export default EditArticle;
