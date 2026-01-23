interface IDataItem {
  name: string;
  startYear: number;
  endYear: number;
  factList: IYearInfo[];
}

type IYearInfo = {
  year: number;
  fact: string;
};

export { IDataItem };
