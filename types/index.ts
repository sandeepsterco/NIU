export interface IPrograms {
  name: string;
  image: string;
  slug: string;
  id: number;
}

export interface ICounter {
  count: string;
  hasplus: boolean;
  title: string;
}

export interface IMPlacement {
  id: number;
  thumbnail: string | null;
  video_url: string | null;
  video: string | null;
  video_iframe: string | null;
  name: string;
  course: string;
  batch: string;
  package: string;
  logo: string | null;
  slug: string;
}

export interface IAlumniStudent {
  id: number;
  message: string;
  name: string;
  course: string;
  batch: string;
  image_thumbnail: string | null;
  video_thumbnail: string | null;
  video: string | null;
  video_url: string | null;
  video_iframe: string | null;
  slug: string;
}

export interface IMHappening {
  id: number;
  title: string;
  date: string;
  image: string;
  slug: string;
}

export interface IHappening{
  subtitle:string;
  btnlink:string;
}

export interface IHeaderData {
  title: string;
  slug: string;
  overwrite_url: string | null;
  target_blank: number;
  children: IHeaderData[];
}

export interface IFooterLink {
  title: string;
  slug: string;
  overwrite_url: string | null;
  target_blank: number;
  display_order: number;
}

export interface IFooterData extends IFooterLink {
  children: IFooterLink[];
}

export interface ISchoolDepartment{
  name:string;
  slug:string;
  display_order:number | null;
}

export interface ILeadership{
  name:string;
  designation:string;
  image:string;
  slug:string;
  id:number;
}

export interface IFacilities{
  image:string;
  alt:string;
  title:string;
}

export interface IResearch{
  research_image:string;
  image_alt_text:string;
  research_title:string;
  research_link:string;
}

export interface IProgram{
  name:string;
  duration:string;
  image:string;
  logo:string;
  short_description:string;
  fees:string;
  brochure:string;
  type:string;
  degree:string;
  schools:string;
}

export interface IFaculty{
  name:string;
  designation:string;
  image:string;
  slug:string;
}