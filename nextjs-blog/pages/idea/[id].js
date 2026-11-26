//wall of imports
import Layout from '../../components/layout';
import { getAllPostIdsidea, getPostDataidea } from '../../lib/posts-idea';
import Head from 'next/head';
//import Date from '../../components/date';
import utilStyles from '../../styles/utils.module.css';

// when this file is used the function Post is called
export default function Post({ postData }) {
// this is how the post page is displayed on the website
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <article>
        <h1 className={utilStyles.headingXl}>{postData.acf.full_name}</h1>
        <div className={utilStyles.lightText}>
          <Date dateString={postData.date} />
        </div>
        <div dangerouslySetInnerHTML={{ __html: postData.acf.what_to_do }} />
        <h2 className={utilStyles.textLg}>
            <div dangerouslySetInnerHTML={{ __html: postData.acf.to_get }} />
        </h2>
        <div dangerouslySetInnerHTML={{ __html: postData.acf.inspiration }} />
      </article>
    </Layout>
  );
}

//this is how the post pages know where they are?
export async function getStaticPaths() {
  const paths = await getAllPostIdsidea();
  return {
    paths,
    fallback: false,
  };
}

// this is how that data gotten for the post pages, i think
export async function getStaticProps({ params }) {
  const postData = await getPostDataidea(params.id);
 
  return {
    props: {
      postData,
    },
    revalidate: 60
  };
}
