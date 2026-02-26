export const adminMenus = {
  menu: [
    {
      label: 'Dashboard',
      route: '/admin/',
      icon: 'user',
    },
    // {
    //   label: 'Dashboard',
    //   route: '/admin/dashboard',
    //   icon: 'Dashboard',
    // },
    {
      label: 'Super Admin',
      icon: 'Admin',
      // this should have submenu as this will not have any route
      //  these are wrong menus but showing you how to do submenus
      submenu: [
        {
          label: 'Staff',
          route: '/admin/staff',
        },
        {
          label: 'Schemes',
          route: '/admin/schemes',
        },
        {
          label: 'Branches',
          route: '/admin/branches',
        },
        {
          label: 'Top Heads',
          route: '/admin/topheads',
        },
        {
          label: 'Agents Cadres',
          route: '/admin/agentcadres',
        },
        {
          label: 'Closing',
          route: '/admin/closing',
        },
        {
          label: 'Content Management',
          route: '/admin/contentmanagement',
        },

        {
          label: 'Configuration Management',
          route: '/admin/config',
        },
        {
          label: 'ACL Management',
          route: '/admin/acl-manager',
        },
        {
          label: 'Edit Transaction Amount',
          route: '/admin/acc-tran-edit',
        },
        {
          label: 'Admin Level',
          icon: 'receipt_long',
          submenu: [
            {
              label: 'Update Invoice No',
              route: '/admin/update-invoice-no',
            },
          ],
        },
        // {
        //   label: 'Update Account Premium',
        //   route: '/admin/update-premium',
        // },
        // {
        //   label: 'Update TDS Related Entries',
        //   route: '/admin/tds-entries',
        // },
      ],
    },
    {
      label: 'HOD Authority',
      icon: 'Auth',
      // this should have submenu as this will not have any route
      //  these are wrong menus but showing you how to do submenus
      submenu: [
        {
          label: 'Mos/Ros/TeleCallers',
          route: '/admin/mosros',
        },

        {
          label: 'Lock & Unlock Accounts',
          route: '/admin/accountlocking',
        },
        // {
        //   label: 'Edit/Delete Transaction',
        //   route: '/admin/transactionremove',
        // },
        {
          label: 'Edit/Delete Transaction',
          icon: 'receipt_long',
          submenu: [
            {
              label: 'Edit / Delete Transaction',
              route: '/admin/transactionremove',
            },
            // {
            //   label: 'Edit Narration',
            //   route: '/admin/transactionnarrationedit',
            // },
            // {
            //   label: 'print Vochuer',
            //   route: '/admin/voucher-print',
            // },
            {
              label: 'Invoice',
              route: '/admin/invoice',
            },
            {
              label: 'Memorandum',
              route: '/admin/memorandum',
            },
          ],
        },
        {
          label: 'Documents Management',
          route: '/admin/documents',
        },
        {
          label: 'Bank List',
          route: '/admin/banklist',
        },
        {
          label: 'Premium Table',
          route: '/admin/premiumtable',
        },
        {
          label: 'Over Draft Limit',
          route: '/admin/odlimit',
        },
        {
          label: 'Log Check',
          route: '/admin/log',
        },
        {
          label: 'Policy',
          route: '/admin/policy',
        },
        {
          label: 'Circular',
          route: '/admin/circular',
        },
      ],
    },
    // {
    //   label: 'GST',
    //   icon: 'Gst',
    //   submenu: [
    //     // {
    //     //   label: 'Supplier',
    //     //   route: '/admin/supplier',
    //     // },
    //     {
    //       label: 'Purchase',
    //       route: '/admin/purchase',
    //     },
    //     {
    //       label: 'Memorandum Apply',
    //       route: '/admin/memorandumcharge',
    //     },
    //     {
    //       label: 'Gst Deposit',
    //       route: '/admin/memorandumdeposit',
    //     },

    //     {
    //       label: 'General GST',
    //       route: '/admin/memorandumgeneralgst',
    //     },
    //     // {
    //     //   label: 'Report',
    //     //   route: '/admin/memorandumreport',
    //     // },
    //   ],
    // },

    {
      label: 'M.A.D',
      submenu: [
        {
          label: 'Members',
          route: '/admin/members',
        },
        {
          label: 'Dealers',
          route: '/admin/dealers',
        },
        {
          label: 'Agents',
          route: '/admin/agents',
        },
        {
          label: 'Supplier',
          route: '/admin/supplier',
        },
        {
          label: 'Employee',
          route: '/admin/employee',
        },
        {
          label: 'Member Insurance',
          route: '/admin/memberinsurance',
        },
      ],
    },
    {
      label: 'Stock',
      route: '/admin/stock',
      icon: 'Stock',
    },
    {
      label: 'Share',
      route: '/admin/sharemanagement',
    },
    {
      label: 'Legal',
      route: '/admin/legal',
      icon: 'legal',
    },
    {
      label: 'Accounts',
      submenu: [
        {
          label: 'Accounts Management',
          route: '/admin/accounts/management',
        },
        // {
        //   label: 'Account Statement',
        //   route: '/admin/accounts/statement',
        // },
        {
          label: 'Statements ',
          route: 'Statements',
          submenu: [
            {
              label: 'Account Statement',
              route: '/admin/accounts/statement',
            },
            {
              label: 'Memorandum Statement',
              route: '/admin/memorandumstatement',
            },
            {
              label: 'Combined Account Statement',
              route: '/admin/combinedaccountstatement',
            },
          ],
        },
        {
          label: 'NOC Management',
          route: '/admin/noc/noclog',
        },
        {
          label: 'Nominee Update In Account',
          route: '/admin/noc/updateaccountandmember',
        },
      ],
    },
    {
      label: 'Transactions',
      icon: 'Transaction',
      submenu: [
        {
          label: 'Deposit',
          route: '/admin/deposite',
        },
        {
          label: 'Loan Deposit',
          route: '/admin/dealerforcloseTransaction',
        },
        {
          label: 'Withdrawl',
          route: '/admin/withdrawl',
        },
        {
          label: 'Journal',
          Icon: 'JV',
          submenu: [
            {
              label: 'Journal (Transfer)',
              route: '/admin/jv',
            },
            {
              label: 'Other Amount Received',
              route: '/admin/otherAmount',
            },
            // {
            //   label: 'For Close Charge',
            //   route: '/admin/forclose',
            // },
            {
              label: 'FCL',
              route: '/admin/forcloseTransaction',
            },

            {
              label: 'Conveyance',
              route: '/admin/conveyance',
            },
            {
              label: 'Fuel',
              route: '/admin/fuel',
            },
            {
              label: 'Loan Penalty Revert',
              route: '/admin/penaltyrevert',
            },
            {
              label: 'Interest Posting Loan Amount',
              route: '/admin/interestposting',
            },
            {
              label: 'JV Importer',
              route: '/admin/jvimporter',
            },
          ],
        },

        {
          label: 'GST',
          Icon: 'Gst',
          submenu: [
            {
              label: 'Purchase',
              route: '/admin/purchase',
            },
            {
              label: 'Memorandum Apply',
              route: '/admin/memorandumcharge',
            },
            {
              label: 'Gst Deposit',
              route: '/admin/memorandumdeposit',
            },
            {
              label: 'General GST',
              route: '/admin/memorandumgeneralgst',
            },
          ],
        },
        {
          label: 'Cash Bank Deposit',
          route: '/admin/cashbankdeposit',
        },
        {
          label: 'Cash Bank Withdrawl',
          route: '/admin/cashbankwithdrawl',
        },
        {
          label: 'Pre Mature Payments',
          route: '/admin/prematurepayment',
        },
        {
          label: 'Salary & Allowances',
          route: '/admin/salaryallowance',
        },
        {
          label: 'Share Transaction',
          route: '/admin/sharetransaction',
        },
        {
          label: 'TDS',
          route: '/admin/tds',
        },
      ],
    },
    {
      label: 'Reports',
      submenu: [
        {
          label: 'Accounts Reports',
          submenu: [
            {
              label: 'Agent TDS Detail Report',
              route: '/admin/agenttdsreports',
            },
            {
              label: 'TDS Reports',
              route: '/admin/tdsreports',
            },
            {
              label: 'GST Purchase',
              route: '/admin/gstpurchasetabs',
            },
            {
              label: 'GST Sale (OutWord)',
              route: '/admin/gstsale',
            },
            {
              label: 'GST R 1',
              route: '/admin/gstr1',
            },
            {
              label: 'GST R 3B',
              route: '/admin/gstr3b',
            },
            {
              label: 'Account Lock Report',
              route: '/admin/accountlockingstatus',
            },
          ],
        },
        {
          label: 'Audit Reports',
          submenu: [
            {
              label: 'Interest Audit',
              route: '/admin/interestdebitaudit',
            },
            {
              label: 'Account Close Report',
              route: '/admin/accountclose',
            },
            {
              label: 'Analyses Reports',
              route: '/admin/memberanalysis',
            },
            {
              label: 'Closing Balance of Account',
              route: '/admin/closingbalanceofaccount',
            },
            {
              label: 'Closing Balance of Member Account',
              route: '/admin/closingbalanceofmembertabs',
            },
            // {
            //   label: 'Closing Balance of Member Account',
            //   route: '/admin/closingbalanceofmemberaccount',
            // },

            {
              label: 'Fixed Assets Report',
              route: '/admin/fixedassets',
            },
            {
              label: 'Scheme Wise Account',
              route: '/admin/schemewiseaccount',
            },
            {
              label: 'Online Transaction Book',
              route: '/admin/daybookonline',
            },
          ],
        },
        {
          label: 'Member Reports',
          submenu: [
            {
              label: 'Member Search',
              route: '/admin/memberlist',
            },
            {
              label: 'Member Form60',
              route: '/admin/memberform60list',
            },
            // {
            //   label: 'Deposit Member Insurance',
            //   route: '/admin/depositmemberinsurance',
            // },
            // {
            //   label: 'Defaulter List',
            //   route: '/admin/defaulterlist',
            // },
            // {
            //   label: 'Active Member',
            //   route: '/admin/activemember',
            // },
            // {
            //   label: 'Member Loan Details',
            //   route: '/admin/memberloandetails',
            // },
            // {
            //   label: 'Member SM Audit',
            //   submenu: [
            //     {
            //       label: 'Member Without SM',
            //       route: '/admin/nosm',
            //     },
            //     {
            //       label: 'Member with Zero Balance SM',
            //       route: '/admin/smwithzerobalance',
            //     },
            //     {
            //       label: 'Member With Multiple SM',
            //       route: '/admin/multiplesm',
            //     },
            //   ],
            // },
            // {
            //   label: 'SM Member Without Active Loan / Deposit Account',
            //   route: '/admin/smwithoutactiveloananddepositaccount',
            // },
            // {
            //   label: 'Member Audit',
            //   route: '/admin/memberaudit',
            // },
            // {
            //   label: 'Member Bank Details',
            //   route: '/admin/memberbankdetail',
            // },
            // {
            //   label: 'Zero Balance Account',
            //   route: '/admin/zerobalanceaccount',
            // },
            // {
            //   label: 'Active Deposit Member',
            //   route: '/admin/activedepositmember',
            // },
          ],
        },
        //agent menus list
        {
          label: 'Agent report',
          submenu: [
            {
              label: 'Agent Search',
              route: '/admin/agentsearch',
            },
            {
              label: 'Agent CRPB / Promotion Report',
              route: '/admin/agentcrpb',
            },
            {
              label: 'Agent Comparative Report',
              route: '/admin/agentcomparative',
            },
            {
              label: 'Agent Comparative Single Record',
              route: '/admin/agentcomparativesingleaccountofmember',
            },

            // {
            //   label: 'New TDS Quaterly Report',
            //   route: '/admin/tdsquaterly',
            // },
            // {
            //   label: 'New TDS Report',
            //   route: '/admin/newtds',
            // },
            {
              label: 'Agent Inoperative Report',
              route: '/admin/agentinoperative',
            },
            // {
            //   label: 'Agent Detail Report',
            //   route: '/admin/agentdetail',
            // },

            // {
            //   label: 'Agent`s Account',
            //   route: '/admin/agentaccount',
            // },
            // {
            //   label: 'Top 10 Business',
            //   route: '/admin/toptanbusiness',
            // },
            // {
            //   label: 'Top 10 Members',
            //   route: '/admin/toptanmembers',
            // },
            // {
            //   label: 'All Agent TDS',
            //   route: '/admin/allagenttds',
            // },
            // {
            //   label: 'TDS Report',
            //   route: '/admin/tdsreport',
            // },
          ],
        },
        //Deposit Report Menus
        {
          label: 'Deposit Reports',
          submenu: [
            {
              label: 'EMI Due List',
              route: '/admin/emiduelist',
            },
            //     {
            //       label: 'DDS Due List',
            //       route: '/admin/ddsduelist',
            //     },
            //     {
            //       label: 'FD Interest Provision',
            //       route: '/admin/fdinterestprovision',
            //     },
            {
              label: 'Last Emi Due List',
              route: '/admin/depositlastemiduelist',
            },
            {
              label: 'Dues To Give',
              route: '/admin/depositduestogive',
            },
            {
              label: 'Dues To Received',
              route: '/admin/depositduestoreceived',
            },
            {
              label: 'Premium Received List',
              route: '/admin/depositpremiumreceivedlist',
            },
            //     {
            //       label: 'Advance Cheque Payment',
            //       route: '/admin/advancechequepayment',
            //     },
            {
              label: 'Mature A/C With CR Bal',
              route: '/admin/matureacwithcrbalance',
            },
            {
              label: 'Non Active Deposit Holder',
              route: '/admin/nonactiverd',
            },
            {
              label: 'Funds Flow Report',
              route: '/admin/fundflow',
            },
            //     {
            //       label: 'Comparative Business Report',
            //       route: '/admin/comparativebusiness',
            //     },
          ],
        },
        //Dealer/ DSA Menus
        {
          label: 'Dealer Reports',
          submenu: [
            {
              label: 'Dealer Comparative Report',
              route: '/admin/dealercomperativereports',
            },
            {
              label: 'Dealer Wise Recovery',
              route: '/admin/dealerwiserecoveryreports',
            },
          ],
        },

        //Loan Menus
        {
          label: 'Loan Report',
          submenu: [
            {
              label: 'Loan Dispatch',
              route: '/admin/loandispatch',
            },
            //     {
            //       label: 'Insurance Due List',
            //       route: '/admin/insurancedue',
            //     },
            //     {
            //       label: 'Approval Letter',
            //       route: '/admin/approvalletter',
            //     },
            {
              label: 'R.C Due List',
              route: '/admin/rcdue',
            },
            {
              label: 'Dealer Statement',
              route: '/admin/dealerstatement',
            },
            //     {
            //       label: 'Dealer Account Statement',
            //       route: '/admin/dealeraccountstatement',
            //     },
            //     {
            //       label: 'NOC',
            //       route: '/admin/noc',
            //     },
            //     {
            //       label: 'Dealer Wise Loan Report',
            //       route: '/admin/dealerwiseloan',
            //     },
            {
              label: 'NOC Report',
              route: '/admin/nocreport',
            },
            //     {
            //       label: 'D.L.A',
            //       route: '/admin/dla',
            //     },
          ],
        },
        //Recovery Report Menus
        {
          label: 'Recovery Reports',
          submenu: [
            {
              label: 'EMI Due List',
              route: '/admin/recoveryemiduelist',
            },
            {
              label: 'Analytical Report Financial Year Wise',
              route: '/admin/recoveryaccanalytical',
            },
            {
              label: 'Analytical New NPA Report',
              route: '/admin/recoverynpaanalytical',
            },
            // {
            //   label: 'GST Received List',
            //   route: '/admin/gstreceivedlist',
            // },
            {
              label: 'Dues To Received List',
              route: '/admin/recoveryduestoreceived',
            },
            {
              label: 'For Close Report',
              route: '/admin/forclosereport',
            },
            {
              label: 'Bike In Stock',
              route: '/admin/bikeinstock',
            },
            {
              label: 'Bike SRA',
              route: '/admin/bikesra',
            },
            {
              label: 'Sell Notice Due',
              route: '/admin/sellNoticeDue',
            },
            {
              label: 'Notice EMI Due List',
              route: '/admin/recoveryemiduelistfornotice',
            },
            {
              label: 'PremiumReceivedList',
              route: '/admin/recoverypremierreceivedlist',
            },
            // {
            //   label: 'No Deposit with Ro last 3 months',
            //   route: '/admin/rovisitaccounts3month',
            // },
            // {
            //   label: 'Dealer Wise Received',
            //   route: '/admin/dealerwisereceived',
            // },
            // {
            //   label: 'RO Account Association',
            //   route: '/admin/roaccountassociation',
            // },
            // {
            //   label: 'TeleCaller Account Association',
            //   route: '/admin/telecalleraccountassociation',
            // },
            // {
            //   label: 'Recovery & Legal Charges Report',
            //   route: '/admin/recoveryandlegalcharges',
            // },
            // {
            //   label: 'Society & Legal Notice',
            //   route: '/admin/societyandlegalnotice',
            // },
          ],
        },
        //General Report Menus
        {
          label: 'General Reports',
          submenu: [
            {
              label: 'Account Details',
              route: '/admin/accountdetails',
            },

            {
              label: 'Periodical Account',
              route: '/admin/periodicalaccount',
            },
            {
              label: 'Periodical Account without Branch',
              route: '/admin/periodicalaccountwithoutbranch',
            },
            {
              label: 'Monthly Branch Wise Collection Report',
              route: '/admin/monthwisecollectionreport',
            },
            {
              label: 'Agent/Dealer Month Wise Collection Report',
              route: '/admin/agentdealermonthwisecollectionreport',
            },
            {
              label: 'Loan/Deposit Growth Report',
              route: '/admin/loandepositgrowthreports',
            },

            {
              label: 'Account Sign',
              route: '/admin/accountsign',
            },
            {
              label: 'General Doccument',
              route: '/admin/generaldocument',
            },
            // {
            //   label: 'Periodical Account With Legal',
            //   route: '/admin/periodicalaccountwithlegal',
            // },
          ],
        },
        //Book  Menus
        {
          label: 'Books',
          submenu: [
            {
              label: 'Day Book',
              route: '/admin/daybook',
            },
            {
              label: 'Cash Book',
              route: '/admin/cashbook',
            },
            {
              label: 'Balance Sheet',
              route: '/admin/balance-sheet',
            },
            {
              label: 'P & L ',
              route: '/admin/pandl',
            },

            // {
            //   label: 'Easy Balance Sheet Component Viewer',
            //   route: '/admin/easybalancesheetcomponent',
            // },
            // {
            //   label: 'P & L',
            //   route: '/admin/pandl',
            // },
            // {
            //   label: 'Voucher Search',
            //   route: '/admin/vouchersearch',
            // },
            // {
            //   label: 'Transaction Count',
            //   route: '/admin/transactioncount',
            // },
          ],
        },
        //Employee  Menus
        {
          label: 'Employee',
          submenu: [
            {
              label: 'Conveyance & Fuel Report',
              route: '/admin/conveyanceandfuel',
            },
            //     {
            //       label: 'Fuel Report',
            //       route: '/admin/fuel',
            //     },
            //     {
            //       label: 'MO Agent Association',
            //       route: '/admin/moagentassociation',
            //     },
            {
              label: 'RO Perfomance',
              route: '/admin/roperfomance',
            },
            //     {
            //       label: 'RO Account Association',
            //       route: '/admin/roaccountassociation',
            //     },
            {
              label: 'TeleCall Perfomance',
              route: '/admin/telecallerperfomance',
            },
            {
              label: 'Employee Request Report',
              route: '/admin/emprequest',
            },
            {
              label: 'Employee Log',
              route: '/admin/emplogsdetails',
            },
          ],
        },
        {
          label: 'Legal Reports',
          submenu: [
            {
              label: 'Legal Emi Due List',
              route: '/admin/legalemiduelist',
            },

            {
              label: 'Legal Due to Received',
              route: '/admin/legalduetoreceive',
            },
            {
              label: 'Legal Various Action Reports',
              route: '/admin/legalactionlist',
            },
            {
              label: 'Legal Case Details Reports',
              route: '/admin/legalcasedetails',
            },
            {
              label: 'Legal Case Details FY Reports ',
              route: '/admin/legalcasedetailsfywise',
            },
            {
              label: 'Legal Case Hearing Report',
              route: '/admin/legalcasehearing',
            },
            {
              label: 'Legal Case Multiple Hearing Stage Report',
              route: '/admin/legalcasemultiplehearing',
            },
            {
              label: 'For Close Report',
              route: '/admin/legalforclosereport',
            },
            // {
            //   label: 'Arbitration Case Detail Report',
            //   route: '/admin/arbitrationcasedetails',
            // },
            //     {
            //       label: 'Cheque Action Pending(Cheque Present)',
            //       route: '/admin/submitedchequeactionpending',
            //     },
            //     {
            //       label: 'Cheque Return Notice',
            //       route: '/admin/chequereturnnotice',
            //     },
            //     {
            //       label: 'Legal Case Submit Due',
            //       route: '/admin/legalcasesubmitdue',
            //     },
            //     {
            //       label: 'Bike Not Sold Due To',
            //       route: '/admin/bikenotsolddue',
            //     },
            //     {
            //       label: 'Legal Case Not Submit Due To',
            //       route: '/admin/legalcasenotsubmitdue',
            //     },
            //     {
            //       label: 'Legal Finalised',
            //       route: '/admin/legalfinalised',
            //     },
          ],
        },
        // {
        //   label: 'Share Reports',
        //   route: '/admin/share',
        // },
      ],
    },
    {
      label: 'Printing',
      submenu: [
        {
          label: 'Print Voucher',
          route: '/admin/printvoucher',
        },
        {
          label: 'F.D Certificate',
          route: '/admin/fdcertificate',
        },
        {
          label: 'Share Certificate',
          route: '/admin/sharecertificate',
        },
        {
          label: 'Interest Certificate',
          route: '/admin/interestCertificate',
        },
        {
          label: 'File Content',
          route: '/admin/filecontent',
        },
        {
          label: 'NOC Print',
          route: '/admin/noccontent',
        },
        // {
        //   label: 'GST Invoice',
        //   route: '/admin/gstinvoice',
        // },
      ],
    },

    // {
    //   label: 'Request',
    //   route: '/admin/request',
    //   icon: 'request_page',
    // },
    {
      label: 'Request',
      submenu: [
        {
          label: 'Trasaction Request',
          route: '/admin/request',
        },
        {
          label: 'Simple Request',
          route: '/admin/simplerequest',
        },
        {
          label: 'Leave Request',
          route: '/admin/leaverequest',
        },
      ],
    },
    {
      label: 'EMI Calculator',
      route: '/admin/calculate-emi',
      icon: 'home',
    },
  ],
};
